<?php

namespace Tests\Feature;

use App\Models\User;
use Database\Seeders\PrizeSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class LaraviltAdminTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(PrizeSeeder::class);
    }

    public function test_guest_is_redirected_to_admin_login(): void
    {
        $response = $this->get('/admin');
        $response->assertRedirect('/admin/login');
    }

    public function test_admin_login_page_renders_successfully(): void
    {
        $response = $this->get('/admin/login');
        $response->assertStatus(200);
    }

    public function test_authenticated_admin_can_access_dashboard_and_resources(): void
    {
        $user = User::factory()->create([
            'email' => 'admin@pekalongan.go.id',
            'name' => 'Operator Samsat',
        ]);

        $this->actingAs($user);

        $dashboardResponse = $this->get('/admin');
        $dashboardResponse->assertStatus(200);

        $prizeResponse = $this->get('/admin/prize');
        $prizeResponse->assertStatus(200);

        $participantResponse = $this->get('/admin/participant');
        $participantResponse->assertStatus(200);

        $winnerResponse = $this->get('/admin/winner');
        $winnerResponse->assertStatus(200);

        $logResponse = $this->get('/admin/draw-log');
        $logResponse->assertStatus(200);
    }
}
