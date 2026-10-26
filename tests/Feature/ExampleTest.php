<?php

namespace Tests\Feature;

use App\Models\User;
use Database\Seeders\PrizeSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ExampleTest extends TestCase
{
    use RefreshDatabase;

    /**
     * A basic test example.
     */
    public function test_the_application_returns_a_successful_response(): void
    {
        $this->seed(PrizeSeeder::class);

        $response = $this->get('/');
        $response->assertRedirect(route('admin.login'));

        $loginResponse = $this->get('/admin/login');
        $loginResponse->assertStatus(200);

        $operatorResponse = $this->get('/operator');
        $operatorResponse->assertRedirect(route('admin.operator'));

        $adminOperator = $this->actingAs(User::factory()->create())->get('/admin/operator');
        $adminOperator->assertStatus(200);
    }
}
