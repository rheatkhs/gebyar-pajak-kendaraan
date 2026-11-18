<?php

namespace Tests\Feature;

use App\Models\ActivityLog;
use App\Models\DrawLog;
use App\Models\Participant;
use App\Models\Prize;
use App\Models\User;
use App\Models\Winner;
use Database\Seeders\PrizeSeeder;
use Illuminate\Foundation\Http\Middleware\PreventRequestForgery;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class LotterySystemTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(PrizeSeeder::class);
        $this->withoutMiddleware(PreventRequestForgery::class);
    }

    public function test_prizes_match_prd_specification(): void
    {
        $this->assertEquals(8, Prize::count());
        $this->assertEquals(23, Prize::sum('total_quantity'));
        $this->assertEquals(23, Prize::sum('remaining_quantity'));

        $kompor = Prize::where('name', 'Kompor Gas')->first();
        $this->assertNotNull($kompor);
        $this->assertEquals('hiburan', $kompor->category);
        $this->assertEquals(6, $kompor->total_quantity);
        $this->assertEquals(6, $kompor->remaining_quantity);
        $this->assertEquals(6, $kompor->order_num);
    }

    public function test_operator_and_stage_screens_load_successfully(): void
    {
        $operatorResponse = $this->get('/operator');
        $operatorResponse->assertRedirect(route('admin.operator'));

        $adminOperator = $this->actingAs(User::factory()->create())->get('/admin/operator');
        $adminOperator->assertStatus(200);

        $stageResponse = $this->get('/stage');
        $stageResponse->assertStatus(200);
        $panduanResponse = $this->get('/panduan');
        $panduanResponse->assertStatus(200);
    }

    public function test_dashboard_loads_successfully_with_stats(): void
    {
        $admin = User::factory()->create();
        $dashboardResponse = $this->actingAs($admin)->get('/admin');
        $dashboardResponse->assertStatus(200);
    }

    public function test_audit_trail_pages_load_successfully(): void
    {
        $admin = User::factory()->create();
        $activityLog = ActivityLog::create([
            'log_name' => 'Test',
            'description' => 'Test Activity',
        ]);

        $activityLogResponse = $this->actingAs($admin)->get('/admin/activity-log');
        $activityLogResponse->assertStatus(200);

        $activityLogViewResponse = $this->actingAs($admin)->get("/admin/activity-log/{$activityLog->id}");
        $activityLogViewResponse->assertStatus(200);

        $drawLog = DrawLog::create([
            'action' => 'TEST_DRAW',
            'payload' => ['test' => true],
        ]);

        $drawLogResponse = $this->actingAs($admin)->get('/admin/draw-log');
        $drawLogResponse->assertStatus(200);

        $drawLogViewResponse = $this->actingAs($admin)->get("/admin/draw-log/{$drawLog->id}");
        $drawLogViewResponse->assertStatus(200);
    }

    public function test_csprng_draw_and_winner_confirmation_lifecycle(): void
    {
        $prize = Prize::where('category', 'utama')->firstOrFail();

        // Create participants
        $p1 = Participant::create([
            'tnkb' => 'G 1234 AA',
            'nama_pemilik' => 'Budi Santoso',
            'alamat' => 'Pekalongan Barat',
            'is_winner' => false,
        ]);

        $p2 = Participant::create([
            'tnkb' => 'G 5678 BB',
            'nama_pemilik' => 'Siti Aminah',
            'alamat' => 'Pekalongan Timur',
            'is_winner' => false,
        ]);

        // 0. Verify unauthenticated requests are rejected with 401
        $this->postJson('/operator/draw', ['prize_id' => $prize->id])
            ->assertStatus(401);

        $this->postJson('/operator/confirm', [
            'prize_id' => $prize->id,
            'participant_id' => $p1->id,
            'audit_signature' => 'unauthenticated-attempt',
        ])->assertStatus(401);

        $admin = User::factory()->create();

        // 1. Draw candidate as authenticated operator
        $drawResponse = $this->actingAs($admin)->postJson('/operator/draw', [
            'prize_id' => $prize->id,
        ]);

        $drawResponse->assertStatus(200)
            ->assertJson([
                'success' => true,
            ]);

        $candidateId = $drawResponse->json('data.candidate.id');
        $auditSignature = $drawResponse->json('data.audit_signature');
        $this->assertContains($candidateId, [$p1->id, $p2->id]);
        $this->assertNotEmpty($auditSignature);

        // 2. Reject confirmation with invalid / tampered audit signature
        $tamperedResponse = $this->actingAs($admin)->postJson('/operator/confirm', [
            'prize_id' => $prize->id,
            'participant_id' => $candidateId,
            'audit_signature' => 'invalid-tampered-signature',
            'notes' => 'Tampered signature test',
        ]);
        $tamperedResponse->assertStatus(422)
            ->assertJson([
                'success' => false,
            ]);

        // 3. Reject confirmation with swapped candidate ID
        $swappedCandidateId = ($candidateId === $p1->id) ? $p2->id : $p1->id;
        $swappedResponse = $this->actingAs($admin)->postJson('/operator/confirm', [
            'prize_id' => $prize->id,
            'participant_id' => $swappedCandidateId,
            'audit_signature' => $auditSignature,
            'notes' => 'Swapped candidate test',
        ]);
        $swappedResponse->assertStatus(422)
            ->assertJson([
                'success' => false,
            ]);

        // 4. Confirm winner with valid audit signature
        $confirmResponse = $this->actingAs($admin)->postJson('/operator/confirm', [
            'prize_id' => $prize->id,
            'participant_id' => $candidateId,
            'audit_signature' => $auditSignature,
            'notes' => 'Disahkan oleh Notaris dan Saksi Kepolisian',
        ]);

        $confirmResponse->assertStatus(200)
            ->assertJson([
                'success' => true,
            ]);

        // Assert winner saved in DB
        $this->assertDatabaseHas('winners', [
            'prize_id' => $prize->id,
            'participant_id' => $candidateId,
        ]);

        // Assert participant marked as winner
        $this->assertTrue(Participant::find($candidateId)->is_winner);

        // Assert prize quantity decremented
        $this->assertEquals(0, $prize->fresh()->remaining_quantity);

        // 5. Prevent duplicate winning
        $secondDrawResponse = $this->actingAs($admin)->postJson('/operator/confirm', [
            'prize_id' => $prize->id,
            'participant_id' => $candidateId,
            'audit_signature' => $auditSignature,
        ]);
        $secondDrawResponse->assertStatus(422);

        // 6. Cancel winner
        $winner = Winner::where('participant_id', $candidateId)->firstOrFail();
        $cancelResponse = $this->actingAs($admin)->postJson("/operator/cancel/{$winner->id}", [
            'reason' => 'Verifikasi dokumen tidak lengkap',
        ]);

        $cancelResponse->assertStatus(200);
        $this->assertFalse(Participant::find($candidateId)->is_winner);
        $this->assertEquals(1, $prize->fresh()->remaining_quantity);
    }

    public function test_csprng_draw_requires_active_prize_and_eligible_participants(): void
    {
        $admin = User::factory()->create();
        $prize = Prize::where('category', 'utama')->firstOrFail();

        // No participants yet -> should fail with 422
        $response = $this->actingAs($admin)->postJson('/operator/draw', [
            'prize_id' => $prize->id,
        ]);
        $response->assertStatus(422)
            ->assertJson([
                'success' => false,
            ]);
    }

    public function test_csrf_protection_is_enforced_on_operator_routes(): void
    {
        $this->withMiddleware([PreventRequestForgery::class]);

        $admin = User::factory()->create();
        $prize = Prize::where('category', 'utama')->firstOrFail();

        // Without CSRF token, POST request must fail with 419
        $response = $this->actingAs($admin)->post('/operator/draw', [
            'prize_id' => $prize->id,
        ]);

        $response->assertStatus(419);
    }
}
