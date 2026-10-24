<?php

namespace App\Laravilt\Admin\Resources\Participant\Form;

use Laravilt\Forms\Components\Textarea;
use Laravilt\Forms\Components\TextInput;
use Laravilt\Forms\Components\Toggle;
use Laravilt\Schemas\Components\Grid;
use Laravilt\Schemas\Components\Section;
use Laravilt\Schemas\Schema;

class ParticipantForm
{
    public static function configure(Schema $form): Schema
    {
        return $form
            ->schema([
                Section::make('Data Wajib Pajak')
                    ->icon('Car')
                    ->collapsible()
                    ->schema([
                        Grid::make(2)
                            ->columns(2)
                            ->schema([
                                TextInput::make('tnkb')
                                    ->label('Plat Nomor (TNKB)')
                                    ->placeholder('cth: G 1234 AB')
                                    ->required()
                                    ->maxLength(255),

                                TextInput::make('nama_pemilik')
                                    ->label('Nama Pemilik')
                                    ->placeholder('Nama lengkap wajib pajak')
                                    ->required()
                                    ->maxLength(255),

                                Textarea::make('alamat')
                                    ->label('Alamat Lengkap')
                                    ->placeholder('Alamat domisili wajib pajak')
                                    ->required()
                                    ->rows(3)
                                    ->columnSpanFull(),

                                Toggle::make('is_winner')
                                    ->label('Status Pernah Menang')
                                    ->default(false),
                            ]),
                    ]),
            ]);
    }
}
