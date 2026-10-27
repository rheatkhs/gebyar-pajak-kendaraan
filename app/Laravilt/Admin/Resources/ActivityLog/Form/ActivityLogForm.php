<?php

namespace App\Laravilt\Admin\Resources\ActivityLog\Form;

use Laravilt\Forms\Components\KeyValue;
use Laravilt\Forms\Components\Select;
use Laravilt\Forms\Components\Textarea;
use Laravilt\Forms\Components\TextInput;
use Laravilt\Schemas\Components\Grid;
use Laravilt\Schemas\Components\Section;
use Laravilt\Schemas\Schema;

class ActivityLogForm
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
                                TextInput::make('log_name')
                                    ->maxLength(255),

                                Select::make('subject_type')
                                    ->options([
                                        // Add options here
                                    ]),

                                TextInput::make('subject_id')
                                    ->numeric(),

                                TextInput::make('event')
                                    ->maxLength(255),

                                TextInput::make('causer_id')
                                    ->numeric(),

                                KeyValue::make('attribute_changes')
                                    ->keyLabel('Key')
                                    ->valueLabel('Value')
                                    ->columnSpanFull(),
                            ]),
                    ]),

                Section::make('Content')
                    ->icon('FileText')
                    ->collapsible()
                    ->schema([
                        Grid::make(2)
                            ->columns(2)
                            ->schema([
                                Textarea::make('description')
                                    ->required()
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
                                Select::make('causer_type')
                                    ->options([
                                        // Add options here
                                    ]),
                            ]),
                    ]),

                Section::make('Settings & Configuration')
                    ->icon('Settings')
                    ->collapsible()
                    ->schema([
                        Grid::make(2)
                            ->columns(2)
                            ->schema([
                                KeyValue::make('properties')
                                    ->keyLabel('Key')
                                    ->valueLabel('Value')
                                    ->columnSpanFull(),
                            ]),
                    ]),
            ]);
    }
}
