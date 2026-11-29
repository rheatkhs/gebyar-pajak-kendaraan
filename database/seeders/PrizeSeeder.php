<?php

namespace Database\Seeders;

use App\Models\Prize;
use Illuminate\Database\Seeder;

class PrizeSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $prizes = [
            [
                'category' => 'utama',
                'name' => 'Sepeda Motor',
                'unit' => 'Unit',
                'total_quantity' => 1,
                'remaining_quantity' => 1,
                'order_num' => 1,
                'is_active' => true,
            ],
            [
                'category' => 'hiburan',
                'name' => 'Sepeda Listrik',
                'unit' => 'Buah',
                'total_quantity' => 1,
                'remaining_quantity' => 1,
                'order_num' => 2,
                'is_active' => true,
            ],
            [
                'category' => 'hiburan',
                'name' => 'Kulkas',
                'unit' => 'Buah',
                'total_quantity' => 1,
                'remaining_quantity' => 1,
                'order_num' => 3,
                'is_active' => true,
            ],
            [
                'category' => 'hiburan',
                'name' => 'Televisi',
                'unit' => 'Buah',
                'total_quantity' => 1,
                'remaining_quantity' => 1,
                'order_num' => 4,
                'is_active' => true,
            ],
            [
                'category' => 'hiburan',
                'name' => 'Mesin Cuci',
                'unit' => 'Buah',
                'total_quantity' => 1,
                'remaining_quantity' => 1,
                'order_num' => 5,
                'is_active' => true,
            ],
            [
                'category' => 'hiburan',
                'name' => 'Kompor Gas',
                'unit' => 'Buah',
                'total_quantity' => 6,
                'remaining_quantity' => 6,
                'order_num' => 6,
                'is_active' => true,
            ],
            [
                'category' => 'hiburan',
                'name' => 'Magic Com',
                'unit' => 'Buah',
                'total_quantity' => 6,
                'remaining_quantity' => 6,
                'order_num' => 7,
                'is_active' => true,
            ],
            [
                'category' => 'hiburan',
                'name' => 'Kipas Angin',
                'unit' => 'Buah',
                'total_quantity' => 6,
                'remaining_quantity' => 6,
                'order_num' => 8,
                'is_active' => true,
            ],
        ];

        Prize::where('name', 'Almari Es')->update(['name' => 'Kulkas']);

        foreach ($prizes as $prize) {
            Prize::updateOrCreate(
                ['name' => $prize['name'], 'category' => $prize['category']],
                $prize
            );
        }
    }
}
