<?php

namespace Tests\Feature;

use App\Models\StageSyncEvent;
use App\Models\User;
use Illuminate\Foundation\Http\Middleware\PreventRequestForgery;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class StageSyncTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->withoutMiddleware(PreventRequestForgery::class);
    }

    public function test_operator_sync_requires_authentication(): void
    {
        $response = $this->postJson('/operator/sync', [
            'type' => 'SELECT_PRIZE',
            'payload' => ['prize_id' => 1],
        ]);

        $response->assertStatus(401);
    }

    public function test_authenticated_operator_can_broadcast_sync_event(): void
    {
        $admin = User::factory()->create();

        $response = $this->actingAs($admin)->postJson('/operator/sync', [
            'msg_id' => 'test-msg-123',
            'type' => 'SELECT_PRIZE',
            'payload' => ['prize_id' => 1, 'name' => 'Sepeda Motor'],
        ]);

        $response->assertStatus(200)
            ->assertJson([
                'success' => true,
                'event' => [
                    'msg_id' => 'test-msg-123',
                    'type' => 'SELECT_PRIZE',
                ],
            ]);

        $this->assertDatabaseHas('stage_sync_events', [
            'msg_id' => 'test-msg-123',
            'type' => 'SELECT_PRIZE',
        ]);
    }

    public function test_stage_poll_retrieves_incremental_events(): void
    {
        StageSyncEvent::create([
            'msg_id' => 'event-1',
            'type' => 'SELECT_PRIZE',
            'payload' => ['prize_id' => 1],
        ]);

        $event2 = StageSyncEvent::create([
            'msg_id' => 'event-2',
            'type' => 'START_ROLL',
            'payload' => ['candidate_id' => 42],
        ]);

        // Poll from last_id = 1
        $response = $this->getJson('/stage/poll?last_id=1');

        $response->assertStatus(200)
            ->assertJson([
                'success' => true,
                'last_id' => $event2->id,
            ]);

        $events = $response->json('events');
        $this->assertCount(1, $events);
        $this->assertEquals('START_ROLL', $events[0]['type']);
    }

    public function test_stage_stream_endpoint_returns_event_stream_headers(): void
    {
        StageSyncEvent::create([
            'msg_id' => 'stream-test',
            'type' => 'STAGE_PING',
            'payload' => ['timestamp' => 123456],
        ]);

        $response = $this->get('/stage/stream?last_id=0');

        $response->assertStatus(200);
        $this->assertStringStartsWith('text/event-stream', (string) $response->headers->get('Content-Type'));
        $this->assertEquals('no', $response->headers->get('X-Accel-Buffering'));
    }
}
