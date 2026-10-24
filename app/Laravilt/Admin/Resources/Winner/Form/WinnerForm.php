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
                Section::make('Basic Information')
                    ->icon('info')
                    ->collapsible()
                    ->schema([
                        Grid::make(2)
                            ->columns(2)
                            ->schema([
                                Select::make('prize_id')
                                    ->relationship('prize', 'name')
                                    ->searchable()
                                    ->preload()
                                    ->required(),

                                Select::make('participant_id')
                                    ->relationship('participant', 'tnkb')
                                    ->searchable()
                                    ->preload()
                                    ->required(),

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

                                TextInput::make('prize_name')
                                    ->required()
                                    ->maxLength(255),

                                DateTimePicker::make('drawn_at')
                                    ->required(),

                                Toggle::make('is_confirmed')
                                    ->default(false),
                            ]),
                    ]),

                Section::make('Content')
                    ->icon('FileText')
                    ->collapsible()
                    ->schema([
                        Grid::make(2)
                            ->columns(2)
                            ->schema([
                                Textarea::make('notes')
                                    ->rows(3)
                                    ->columnSpanFull(),
                            ]),
                    ]),

                Section::make('Status & Classification')
                    ->icon('Tag')
                    ->collapsible()
                    ->schema([
                        Grid::make(2)
                            ->columns(2)
                            ->schema([
                                Select::make('prize_category')
                                    ->required()
                                    ->options([
                                        // Add options here
                                    ]),
                            ]),
                    ]),
            ]);
    }
}
