<?php

namespace App\Laravilt\Admin\Resources\Prize\Form;

use Laravilt\Forms\Components\Select;
use Laravilt\Forms\Components\TextInput;
use Laravilt\Forms\Components\Toggle;
use Laravilt\Schemas\Components\Grid;
use Laravilt\Schemas\Components\Section;
use Laravilt\Schemas\Schema;

class PrizeForm
{
    public static function configure(Schema $form): Schema
    {
        return $form
            ->schema([
                Section::make('Informasi Hadiah')
                    ->icon('Trophy')
                    ->collapsible()
                    ->schema([
                        Grid::make(2)
                            ->columns(2)
                            ->schema([
                                TextInput::make('name')
                                    ->label('Nama Hadiah')
                                    ->required()
                                    ->maxLength(255),

                                TextInput::make('unit')
                                    ->label('Satuan (cth: Unit, Buah)')
                                    ->required()
                                    ->maxLength(255),

                                Select::make('category')
                                    ->label('Kategori')
                                    ->required()
                                    ->options([
                                        'utama' => 'Hadiah Utama',
                                        'hiburan' => 'Hadiah Hiburan',
                                    ]),

                                TextInput::make('order_num')
                                    ->label('Nomor Urut')
                                    ->numeric()
                                    ->required(),
                            ]),
                    ]),

                Section::make('Kuota & Ketersediaan')
                    ->icon('Layers')
                    ->collapsible()
                    ->schema([
                        Grid::make(2)
                            ->columns(2)
                            ->schema([
                                TextInput::make('total_quantity')
                                    ->label('Total Kuota')
                                    ->numeric()
                                    ->required(),

                                TextInput::make('remaining_quantity')
                                    ->label('Sisa Kuota')
                                    ->numeric()
                                    ->required(),
                            ]),
                    ]),

                Section::make('Status')
                    ->icon('CheckCircle')
                    ->collapsible()
                    ->schema([
                        Grid::make(2)
                            ->columns(2)
                            ->schema([
                                Toggle::make('is_active')
                                    ->label('Status Aktif')
                                    ->default(true),
                            ]),
                    ]),
            ]);
    }
}
