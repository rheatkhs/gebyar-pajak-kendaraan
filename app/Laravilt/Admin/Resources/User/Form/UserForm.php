<?php

namespace App\Laravilt\Admin\Resources\User\Form;

use Laravilt\Forms\Components\KeyValue;
use Laravilt\Forms\Components\Select;
use Laravilt\Forms\Components\TextInput;
use Laravilt\Forms\Components\Toggle;
use Laravilt\Schemas\Components\Grid;
use Laravilt\Schemas\Components\Section;
use Laravilt\Schemas\Schema;

class UserForm
{
    public static function configure(Schema $form): Schema
    {
        return $form
            ->schema([
                Section::make('Informasi Pengguna')
                    ->icon('User')
                    ->collapsible()
                    ->schema([
                        Grid::make(2)
                            ->columns(2)
                            ->schema([
                                TextInput::make('name')
                                    ->label('Nama Lengkap')
                                    ->required()
                                    ->maxLength(255),

                                TextInput::make('email')
                                    ->label('Alamat Email')
                                    ->email()
                                    ->required()
                                    ->maxLength(255),

                                TextInput::make('locale')
                                    ->label('Bahasa')
                                    ->default('id')
                                    ->maxLength(255),

                                TextInput::make('timezone')
                                    ->label('Zona Waktu')
                                    ->default('Asia/Jakarta')
                                    ->maxLength(255),
                            ]),
                    ]),

                Section::make('Keamanan & Otentikasi')
                    ->icon('Shield')
                    ->collapsible()
                    ->schema([
                        Grid::make(2)
                            ->columns(2)
                            ->schema([
                                Toggle::make('two_factor_enabled')
                                    ->label('Otentikasi Dua Faktor (2FA)')
                                    ->default(false),
                            ]),
                    ]),
            ]);
    }
}
