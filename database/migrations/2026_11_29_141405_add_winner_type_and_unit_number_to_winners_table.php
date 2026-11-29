<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('winners', function (Blueprint $table) {
            $table->string('winner_type', 20)->default('utama')->after('prize_category');
            $table->unsignedInteger('unit_number')->default(1)->after('winner_type');
            $table->index(['prize_id', 'unit_number', 'winner_type']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('winners', function (Blueprint $table) {
            $table->dropIndex(['prize_id', 'unit_number', 'winner_type']);
            $table->dropColumn(['winner_type', 'unit_number']);
        });
    }
};
