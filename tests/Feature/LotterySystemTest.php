<?php

namespace Tests\Feature;

use App\Models\ActivityLog;
use App\Models\DrawLog;
use App\Models\Participant;
use App\Models\Prize;
use App\Models\User;
use App\Models\Winner;
use Database\Seeders\PrizeSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class LotterySystemTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(PrizeSeeder::class);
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

        // 1. Draw candidate
        $drawResponse = $this->postJson('/operator/draw', [
            'prize_id' => $prize->id,
        ]);

        $drawResponse->assertStatus(200)
            ->assertJson([
                'success' => true,
            ]);

        $candidateId = $drawResponse->json('data.candidate.id');
        $this->assertContains($candidateId, [$p1->id, $p2->id]);

        // 2. Confirm winner
        $confirmResponse = $this->postJson('/operator/confirm', [
            'prize_id' => $prize->id,
            'participant_id' => $candidateId,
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

        // 3. Prevent duplicate winning
        $secondDrawResponse = $this->postJson('/operator/confirm', [
            'prize_id' => $prize->id,
            'participant_id' => $candidateId,
        ]);
        $secondDrawResponse->assertStatus(422);

        // 4. Cancel winner
        $winner = Winner::where('participant_id', $candidateId)->firstOrFail();
        $cancelResponse = $this->postJson("/operator/cancel/{$winner->id}", [
            'reason' => 'Verifikasi dokumen tidak lengkap',
        ]);

        $cancelResponse->assertStatus(200);
        $this->assertFalse(Participant::find($candidateId)->is_winner);
        $this->assertEquals(1, $prize->fresh()->remaining_quantity);
    }
}
