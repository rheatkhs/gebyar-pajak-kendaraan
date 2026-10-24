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
                Section::make('Basic Information')
                    ->icon('info')
                    ->collapsible()
                    ->schema([
                        Grid::make(2)
                            ->columns(2)
                            ->schema([
                                TextInput::make('tnkb')
                                    ->required()
                                    ->maxLength(255),

                                TextInput::make('nama_pemilik')
                                    ->required()
                                    ->maxLength(255),

                                Textarea::make('alamat')
                                    ->required()
                                    ->rows(3)
                                    ->columnSpanFull(),

                                Toggle::make('is_winner')
                                    ->default(false),
                            ]),
                    ]),
            ]);
    }
}
