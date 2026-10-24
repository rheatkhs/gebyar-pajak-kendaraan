<?php

namespace App\Laravilt\Admin\Resources\Winner\Table;

use Laravilt\Actions\BulkActionGroup;
use Laravilt\Actions\DeleteAction;
use Laravilt\Actions\DeleteBulkAction;
use Laravilt\Actions\EditAction;
use Laravilt\Actions\ViewAction;
use Laravilt\Tables\Columns\TextColumn;
use Laravilt\Tables\Columns\ToggleColumn;
use Laravilt\Tables\Table;

class WinnerTable
{
    public static function configure(Table $table): Table
    {
        return $table
            ->columns([
                TextColumn::make('id')->sortable()
                    ->toggleable(isToggledHiddenByDefault: true),

                TextColumn::make('prize.name')
                    ->label('Prize')->sortable(),

                TextColumn::make('participant.tnkb')
                    ->label('Participant')->sortable(),

                TextColumn::make('tnkb')->sortable(),

                TextColumn::make('nama_pemilik')->sortable(),

                TextColumn::make('alamat')->sortable(),

                TextColumn::make('prize_name')->sortable(),

                TextColumn::make('prize_category')->sortable(),

                TextColumn::make('drawn_at')->sortable()
                    ->dateTime(),

                ToggleColumn::make('is_confirmed'),

                TextColumn::make('notes')->sortable(),

                TextColumn::make('created_at')->sortable()
                    ->dateTime()
                    ->toggleable(isToggledHiddenByDefault: true),

                TextColumn::make('updated_at')->sortable()
                    ->dateTime()
                    ->toggleable(isToggledHiddenByDefault: true),
            ])
            ->filters([
                // Add filters here
            ])
            ->recordActions([
                ViewAction::make(),
                EditAction::make(),
                DeleteAction::make(),
            ])
            ->toolbarActions([
                BulkActionGroup::make([
                    DeleteBulkAction::make(),
                ]),
            ])
            ->defaultSort('created_at', 'desc')
            ->paginated([10, 25, 50, 100])
            ->searchable();
    }
}
