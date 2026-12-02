<?php

namespace Tests\Feature;

use App\Models\ActivityLog;
use App\Models\DrawLog;
use App\Models\Participant;
use App\Models\Prize;
use App\Models\User;
use App\Models\Winner;
use Barryvdh\DomPDF\Facade\Pdf;
use Database\Seeders\PrizeSeeder;
use Illuminate\Foundation\Http\Middleware\PreventRequestForgery;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Mockery;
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

        $p3 = Participant::create([
            'tnkb' => 'G 9999 CC',
            'nama_pemilik' => 'Ahmad Dahlan',
            'alamat' => 'Pekalongan Utara',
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

        // 1. Draw candidate 1 (Pemenang Utama) as authenticated operator
        $drawResponse = $this->actingAs($admin)->postJson('/operator/draw', [
            'prize_id' => $prize->id,
        ]);

        $drawResponse->assertStatus(200)
            ->assertJson([
                'success' => true,
            ]);

        $candidateId = $drawResponse->json('data.candidate.id');
        $auditSignature = $drawResponse->json('data.audit_signature');
        $this->assertEquals('utama', $drawResponse->json('data.winner_type'));
        $this->assertEquals(1, $drawResponse->json('data.unit_number'));
        $this->assertContains($candidateId, [$p1->id, $p2->id, $p3->id]);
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

        // 4. Confirm winner 1 (Pemenang Utama) with valid audit signature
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

        // Assert winner 1 saved in DB with correct winner_type
        $this->assertDatabaseHas('winners', [
            'prize_id' => $prize->id,
            'participant_id' => $candidateId,
            'winner_type' => 'utama',
            'unit_number' => 1,
        ]);

        // Assert participant marked as winner
        $this->assertTrue(Participant::find($candidateId)->is_winner);

        // For Hadiah Utama, unit 1 requires 3 draws (1 Utama + 2 Cadangan).
        // Since only 1 draw (Utama) is confirmed, remaining_quantity is still 1.
        $this->assertEquals(1, $prize->fresh()->remaining_quantity);

        // 5. Draw candidate 2 (Cadangan 1)
        $draw2Response = $this->actingAs($admin)->postJson('/operator/draw', [
            'prize_id' => $prize->id,
        ]);
        $draw2Response->assertStatus(200);
        $this->assertEquals('cadangan_1', $draw2Response->json('data.winner_type'));
        $this->assertEquals(1, $draw2Response->json('data.unit_number'));
        $candidate2Id = $draw2Response->json('data.candidate.id');
        $auditSignature2 = $draw2Response->json('data.audit_signature');

        $confirm2Response = $this->actingAs($admin)->postJson('/operator/confirm', [
            'prize_id' => $prize->id,
            'participant_id' => $candidate2Id,
            'audit_signature' => $auditSignature2,
        ]);
        $confirm2Response->assertStatus(200);
        $this->assertDatabaseHas('winners', [
            'prize_id' => $prize->id,
            'participant_id' => $candidate2Id,
            'winner_type' => 'cadangan_1',
            'unit_number' => 1,
        ]);
        $this->assertEquals(1, $prize->fresh()->remaining_quantity);

        // 6. Draw candidate 3 (Cadangan 2 - Final draw for Unit 1)
        $draw3Response = $this->actingAs($admin)->postJson('/operator/draw', [
            'prize_id' => $prize->id,
        ]);
        $draw3Response->assertStatus(200);
        $this->assertEquals('cadangan_2', $draw3Response->json('data.winner_type'));
        $this->assertEquals(1, $draw3Response->json('data.unit_number'));
        $candidate3Id = $draw3Response->json('data.candidate.id');
        $auditSignature3 = $draw3Response->json('data.audit_signature');

        $confirm3Response = $this->actingAs($admin)->postJson('/operator/confirm', [
            'prize_id' => $prize->id,
            'participant_id' => $candidate3Id,
            'audit_signature' => $auditSignature3,
        ]);
        $confirm3Response->assertStatus(200);
        $this->assertDatabaseHas('winners', [
            'prize_id' => $prize->id,
            'participant_id' => $candidate3Id,
            'winner_type' => 'cadangan_2',
            'unit_number' => 1,
        ]);

        // After all 3 draws for unit 1 completed, remaining_quantity is 0!
        $this->assertEquals(0, $prize->fresh()->remaining_quantity);

        // 7. Prevent duplicate winning
        $duplicateResponse = $this->actingAs($admin)->postJson('/operator/confirm', [
            'prize_id' => $prize->id,
            'participant_id' => $candidateId,
            'audit_signature' => $auditSignature,
        ]);
        $duplicateResponse->assertStatus(422);

        // 8. Prevent drawing again when all draws are complete
        $overflowDraw = $this->actingAs($admin)->postJson('/operator/draw', [
            'prize_id' => $prize->id,
        ]);
        $overflowDraw->assertStatus(422);

        // 9. Cancel winner (candidate 3)
        $winner3 = Winner::where('participant_id', $candidate3Id)->firstOrFail();
        $cancelResponse = $this->actingAs($admin)->postJson("/operator/cancel/{$winner3->id}", [
            'reason' => 'Verifikasi dokumen tidak lengkap',
        ]);

        $cancelResponse->assertStatus(200);
        $this->assertFalse(Participant::find($candidate3Id)->is_winner);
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

    public function test_openspout_preview_detects_duplicates_and_valid_records(): void
    {
        $admin = User::factory()->create();
        $file = UploadedFile::fake()->createWithContent(
            'peserta.csv',
            "TNKB,NAMA,ALAMAT\nG 1234 AB,Budi Santoso,Pekalongan Barat\nG 1234 AB,Budi Duplikat,Pekalongan Timur\nG,Invalid Plat,Pekalongan Utara\nG 5678 CD,Siti Aminah,Pekalongan Selatan\n"
        );

        $response = $this->actingAs($admin)->post('/operator/import/preview', [
            'file' => $file,
        ], ['Accept' => 'application/json']);

        $response->assertOk()
            ->assertJsonPath('success', true)
            ->assertJsonPath('preview.total_rows', 4)
            ->assertJsonPath('preview.valid_rows', 2)
            ->assertJsonPath('preview.skipped_rows', 2);

        $preview = $response->json('preview');
        $this->assertCount(2, $preview['skipped_data']);
        $this->assertStringContainsString('Duplikat', $preview['skipped_data'][0]['reason']);
    }

    public function test_openspout_import_inserts_records_into_database(): void
    {
        $admin = User::factory()->create();
        $file = UploadedFile::fake()->createWithContent(
            'peserta_import.csv',
            "TNKB,NAMA,ALAMAT\nG 9999 ZZ,Wahyu Hidayat,Krapyak Pekalongan\nG 8888 YY,Dewi Sartika,Panjang Pekalongan\n"
        );

        $response = $this->actingAs($admin)->post('/operator/import', [
            'file' => $file,
            'truncate' => '0',
        ], ['Accept' => 'application/json']);

        $response->assertOk()
            ->assertJsonPath('success', true);

        $this->assertDatabaseHas('participants', [
            'tnkb' => 'G 9999 ZZ',
            'nama_pemilik' => 'Wahyu Hidayat',
        ]);
    }

    public function test_berita_acara_web_and_pdf_routes_load_successfully(): void
    {
        $prize = Prize::firstOrFail();
        $participant = Participant::create([
            'tnkb' => 'G 1111 AA',
            'nama_pemilik' => 'Ahmad Pemenang',
            'alamat' => 'Pekalongan Kota',
            'is_winner' => true,
        ]);

        Winner::create([
            'participant_id' => $participant->id,
            'prize_id' => $prize->id,
            'prize_name' => $prize->name,
            'prize_category' => $prize->category,
            'tnkb' => $participant->tnkb,
            'nama_pemilik' => $participant->nama_pemilik,
            'alamat' => $participant->alamat,
            'drawn_at' => now(),
            'is_confirmed' => true,
        ]);

        $htmlResponse = $this->get('/berita-acara');
        $htmlResponse->assertOk()
            ->assertSee('Badan Pendapatan Daerah (Bapenda)')
            ->assertSee('CAYEKTI WIDIGDO, A.P., M.Si.')
            ->assertSee('EDY SUPARNO, S.H., M.Kn.')
            ->assertSee('SRIYANA, S.Sos., M.Si.')
            ->assertSee('KOMPOL MIYARDI, S.H.')
            ->assertSee('G 1111 AA');

        $pdfResponse = $this->get('/berita-acara/pdf');
        $pdfResponse->assertOk();
        $this->assertStringContainsString('application/pdf', $pdfResponse->headers->get('content-type'));
    }

    public function test_bast_single_and_global_pdf_routes_load_successfully(): void
    {
        $admin = User::factory()->create();
        $prize = Prize::firstOrFail();
        $participant = Participant::create([
            'tnkb' => 'G 2222 BB',
            'nama_pemilik' => 'Siti Juara',
            'alamat' => 'Pekalongan Barat',
            'nik' => '3375010000000001',
            'is_winner' => true,
        ]);

        $winner = Winner::create([
            'participant_id' => $participant->id,
            'prize_id' => $prize->id,
            'prize_name' => $prize->name,
            'prize_category' => $prize->category,
            'tnkb' => $participant->tnkb,
            'nama_pemilik' => $participant->nama_pemilik,
            'alamat' => $participant->alamat,
            'drawn_at' => now(),
            'is_confirmed' => true,
        ]);

        $bastResponse = $this->actingAs($admin)->get("/operator/winners/{$winner->id}/bast");
        $bastResponse->assertOk();
        $this->assertStringContainsString('application/pdf', $bastResponse->headers->get('content-type'));

        $globalResponse = $this->actingAs($admin)->get('/operator/winners-bast-global');
        $globalResponse->assertOk();
        $this->assertStringContainsString('application/pdf', $globalResponse->headers->get('content-type'));

        $globalHtml = view('berita-acara-global-pdf', [
            'winners' => Winner::with(['prize', 'participant'])->where('winners.is_confirmed', true)->orderedByPrizePriority()->get(),
            'dateString' => 'Kamis, 3 Desember 2026',
            'eventDateShort' => '3 Desember 2026',
            'eventYear' => '2026',
            'eventMonth' => '12',
        ])->render();

        $this->assertStringContainsString('Badan Pendapatan Keuangan dan Aset Daerah', $globalHtml);
        $this->assertStringContainsString('CAYEKTI WIDIGDO, A.P., M.Si.', $globalHtml);
        $this->assertStringContainsString('NIP. 19750729 199412 1 001', $globalHtml);
        $this->assertStringContainsString('<th style="width: 24%;">Hadiah</th>', $globalHtml);
        $this->assertStringContainsString('[PEMENANG UTAMA]', $globalHtml);
        $this->assertStringNotContainsString('(BPKAD)', $globalHtml);
        $this->assertStringNotContainsString('UPPD / SAMSAT KOTA PEKALONGAN', $globalHtml);
        $this->assertStringNotContainsString('Bapenda', $globalHtml);
        $this->assertStringNotContainsString('Kategori / Hadiah', $globalHtml);
        $this->assertStringNotContainsString('(UTAMA)', $globalHtml);
        $this->assertStringNotContainsString('(HIBURAN)', $globalHtml);

        $singleHtml = view('berita-acara-penyerahan-pdf', [
            'winner' => $winner->load(['prize', 'participant']),
            'dateString' => 'Kamis, 3 Desember 2026',
            'eventDateShort' => '3 Desember 2026',
            'eventYear' => '2026',
            'eventMonth' => '12',
        ])->render();

        $this->assertStringContainsString('Badan Pendapatan Keuangan dan Aset Daerah', $singleHtml);
        $this->assertStringContainsString('Kepala Badan Pendapatan Keuangan dan Aset Daerah Kota Pekalongan', $singleHtml);
        $this->assertStringContainsString('CAYEKTI WIDIGDO, A.P., M.Si.', $singleHtml);
        $this->assertStringContainsString('19750729 199412 1 001', $singleHtml);
        $this->assertStringNotContainsString('(BPKAD)', $singleHtml);
        $this->assertStringNotContainsString('UPPD / SAMSAT KOTA PEKALONGAN', $singleHtml);
        $this->assertStringNotContainsString('Bapenda', $singleHtml);
    }

    public function test_global_bast_orders_winners_by_prize_priority_instead_of_draw_time(): void
    {
        $admin = User::factory()->create();
        $motor = Prize::where('name', 'Sepeda Motor')->firstOrFail();
        $kompor = Prize::where('name', 'Kompor Gas')->firstOrFail();
        $kipas = Prize::where('name', 'Kipas Angin')->firstOrFail();

        $entries = [
            // Drawn first chronologically, lowest priority prize (order_num 8)
            ['tnkb' => 'G 8001 AA', 'prize' => $kipas, 'unit_number' => 1, 'winner_type' => 'utama', 'drawn_at' => now()->subMinutes(50)],
            // Drawn second, Kompor Gas unit 2 before unit 1 (order_num 6)
            ['tnkb' => 'G 6002 AA', 'prize' => $kompor, 'unit_number' => 2, 'winner_type' => 'utama', 'drawn_at' => now()->subMinutes(40)],
            ['tnkb' => 'G 6001 AA', 'prize' => $kompor, 'unit_number' => 1, 'winner_type' => 'utama', 'drawn_at' => now()->subMinutes(30)],
            // Drawn last chronologically, highest priority prize (order_num 1), with cadangan drawn out of order
            ['tnkb' => 'G 1003 AA', 'prize' => $motor, 'unit_number' => 1, 'winner_type' => 'cadangan_2', 'drawn_at' => now()->subMinutes(20)],
            ['tnkb' => 'G 1001 AA', 'prize' => $motor, 'unit_number' => 1, 'winner_type' => 'utama', 'drawn_at' => now()->subMinutes(10)],
            ['tnkb' => 'G 1002 AA', 'prize' => $motor, 'unit_number' => 1, 'winner_type' => 'cadangan_1', 'drawn_at' => now()->subMinutes(5)],
        ];

        foreach ($entries as $index => $entry) {
            $participant = Participant::create([
                'tnkb' => $entry['tnkb'],
                'nama_pemilik' => "Pemilik {$index}",
                'alamat' => 'Kota Pekalongan',
                'nik' => "337501000000001{$index}",
                'is_winner' => true,
            ]);

            Winner::create([
                'participant_id' => $participant->id,
                'prize_id' => $entry['prize']->id,
                'prize_name' => $entry['prize']->name,
                'prize_category' => $entry['prize']->category,
                'unit_number' => $entry['unit_number'],
                'winner_type' => $entry['winner_type'],
                'tnkb' => $participant->tnkb,
                'nama_pemilik' => $participant->nama_pemilik,
                'alamat' => $participant->alamat,
                'drawn_at' => $entry['drawn_at'],
                'is_confirmed' => true,
            ]);
        }

        $capturedWinners = null;
        $mockPdf = Mockery::mock(\Barryvdh\DomPDF\PDF::class);
        $mockPdf->shouldReceive('stream')
            ->once()
            ->with('Berita-Acara-Pengundian-Global.pdf')
            ->andReturn(response('PDF_OK', 200, ['Content-Type' => 'application/pdf']));

        Pdf::shouldReceive('loadView')
            ->once()
            ->withArgs(function (string $view, array $data) use (&$capturedWinners) {
                if ($view !== 'berita-acara-global-pdf') {
                    return false;
                }

                $capturedWinners = $data['winners'];

                return true;
            })
            ->andReturn($mockPdf);

        $this->actingAs($admin)->get('/operator/winners-bast-global')->assertOk();

        $this->assertNotNull($capturedWinners);
        $this->assertSame(
            ['G 1001 AA', 'G 1002 AA', 'G 1003 AA', 'G 6001 AA', 'G 6002 AA', 'G 8001 AA'],
            $capturedWinners->pluck('tnkb')->all()
        );
    }

    public function test_artisan_import_participants_command(): void
    {
        $tempCsv = tempnam(sys_get_temp_dir(), 'test_cmd_import_').'.csv';
        file_put_contents($tempCsv, "TNKB,NAMA,ALAMAT\nG 7777 KL,Imam Komando,Pekalongan Timur\n");

        $this->artisan('undian:import-csv', [
            'file' => $tempCsv,
            '--truncate' => true,
        ])->assertExitCode(0);

        $this->assertDatabaseHas('participants', [
            'tnkb' => 'G 7777 KL',
            'nama_pemilik' => 'Imam Komando',
        ]);

        if (file_exists($tempCsv)) {
            @unlink($tempCsv);
        }
    }

    public function test_stage_sync_broadcasts_events_publicly(): void
    {
        $response = $this->postJson('/stage/sync', [
            'type' => 'STOP_ROLL',
            'msg_id' => 'test-sync-msg-123',
            'payload' => [
                'candidate' => [
                    'id' => 999,
                    'tnkb' => 'G 9999 XX',
                ],
            ],
        ]);

        $response->assertOk()
            ->assertJsonPath('success', true)
            ->assertJsonPath('event.type', 'STOP_ROLL')
            ->assertJsonPath('event.msg_id', 'test-sync-msg-123');

        $this->assertDatabaseHas('stage_sync_events', [
            'msg_id' => 'test-sync-msg-123',
            'type' => 'STOP_ROLL',
        ]);
    }

    public function test_stage_poll_endpoint(): void
    {
        $response = $this->getJson('/stage/poll');
        $response->assertOk()
            ->assertJsonPath('success', true);
    }
}
