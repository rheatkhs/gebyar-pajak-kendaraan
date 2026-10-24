<?php

namespace App\Laravilt\Admin\Resources\Winner\Form;

use Laravilt\Forms\Components\DateTimePicker;
use Laravilt\Forms\Components\Select;
use Laravilt\Forms\Components\Textarea;
use Laravilt\Forms\Components\TextInput;
use Laravilt\Forms\Components\Toggle;
use Laravilt\Schemas\Components\Grid;
use Laravilt\Schemas\Components\Section;
use Laravilt\Schemas\Schema;

class WinnerForm
{
    public static function configure(Schema $form): Schema
    {
        return $form
            ->schema([
                Section::make('Informasi Pemenang')
                    ->icon('Award')
                    ->collapsible()
                    ->schema([
                        Grid::make(2)
                            ->columns(2)
                            ->schema([
                                Select::make('prize_id')
                                    ->label('Hadiah')
                                    ->relationship('prize', 'name')
                                    ->searchable()
                                    ->preload()
                                    ->required(),

                                Select::make('prize_category')
                                    ->label('Kategori Hadiah')
                                    ->required()
                                    ->options([
                                        'utama' => 'Hadiah Utama',
                                        'hiburan' => 'Hadiah Hiburan',
                                    ]),

                                TextInput::make('tnkb')
                                    ->label('Plat Nomor (TNKB)')
                                    ->required()
                                    ->maxLength(255),

                                TextInput::make('nama_pemilik')
                                    ->label('Nama Pemilik')
                                    ->required()
                                    ->maxLength(255),

                                Textarea::make('alamat')
                                    ->label('Alamat Lengkap')
                                    ->required()
                                    ->rows(3)
                                    ->columnSpanFull(),

                                DateTimePicker::make('drawn_at')
                                    ->label('Waktu Pengundian')
                                    ->required(),

                                Toggle::make('is_confirmed')
                                    ->label('Disahkan / Sah')
                                    ->default(true),

                                Textarea::make('notes')
                                    ->label('Catatan Verifikasi Saksi & Notaris')
                                    ->rows(3)
                                    ->columnSpanFull(),
                            ]),
                    ]),
            ]);
    }
}
