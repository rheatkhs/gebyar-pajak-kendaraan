<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        DB::table('prizes')->where('name', 'Almari Es')->update([
            'name' => 'Kulkas',
            'order_num' => 3,
        ]);

        DB::table('prizes')->where('name', 'Televisi')->update([
            'order_num' => 4,
        ]);

        DB::table('prizes')->where('name', 'Magic Com')->update([
            'order_num' => 7,
        ]);

        DB::table('prizes')->where('name', 'Kipas Angin')->update([
            'order_num' => 8,
        ]);

        DB::table('winners')->where('prize_name', 'Almari Es')->update([
            'prize_name' => 'Kulkas',
        ]);
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        DB::table('prizes')->where('name', 'Kulkas')->update([
            'name' => 'Almari Es',
            'order_num' => 4,
        ]);

        DB::table('prizes')->where('name', 'Televisi')->update([
            'order_num' => 3,
        ]);

        DB::table('prizes')->where('name', 'Kipas Angin')->update([
            'order_num' => 7,
        ]);

        DB::table('prizes')->where('name', 'Magic Com')->update([
            'order_num' => 8,
        ]);

        DB::table('winners')->where('prize_name', 'Kulkas')->update([
            'prize_name' => 'Almari Es',
        ]);
    }
};
