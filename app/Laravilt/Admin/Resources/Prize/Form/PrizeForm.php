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
                Section::make('Basic Information')
                    ->icon('info')
                    ->collapsible()
                    ->schema([
                        Grid::make(2)
                            ->columns(2)
                            ->schema([
                                TextInput::make('name')
                                    ->required()
                                    ->maxLength(255),

                                TextInput::make('unit')
                                    ->required()
                                    ->maxLength(255),

                                TextInput::make('remaining_quantity')
                                    ->numeric()
                                    ->required(),

                                TextInput::make('order_num')
                                    ->numeric()
                                    ->required(),
                            ]),
                    ]),

                Section::make('Status & Classification')
                    ->icon('Tag')
                    ->collapsible()
                    ->schema([
                        Grid::make(2)
                            ->columns(2)
                            ->schema([
                                Select::make('category')
                                    ->required()
                                    ->options([
                                        // Add options here
                                    ]),
                            ]),
                    ]),

                Section::make('Pricing & Finance')
                    ->icon('DollarSign')
                    ->collapsible()
                    ->schema([
                        Grid::make(2)
                            ->columns(2)
                            ->schema([
                                TextInput::make('total_quantity')
                                    ->numeric()
                                    ->prefix('$')
                                    ->required(),
                            ]),
                    ]),

                Section::make('Options')
                    ->icon('ToggleLeft')
                    ->collapsible()
                    ->schema([
                        Grid::make(2)
                            ->columns(2)
                            ->schema([
                                Toggle::make('is_active')
                                    ->default(true),
                            ]),
                    ]),
            ]);
    }
}
