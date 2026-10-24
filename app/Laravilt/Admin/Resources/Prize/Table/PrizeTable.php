<?php

namespace App\Laravilt\Admin\Resources\Prize\Table;

use Laravilt\Actions\BulkActionGroup;
use Laravilt\Actions\DeleteAction;
use Laravilt\Actions\DeleteBulkAction;
use Laravilt\Actions\EditAction;
use Laravilt\Actions\ViewAction;
use Laravilt\Tables\Columns\TextColumn;
use Laravilt\Tables\Columns\ToggleColumn;
use Laravilt\Tables\Table;

class PrizeTable
{
    public static function configure(Table $table): Table
    {
        return $table
            ->columns([
                TextColumn::make('id')->label('ID')->sortable()
                    ->toggleable(isToggledHiddenByDefault: true),

                TextColumn::make('category')->label('Kategori')->sortable(),

                TextColumn::make('name')->label('Nama Hadiah')->searchable()->sortable(),

                TextColumn::make('unit')->label('Satuan')->sortable(),

                TextColumn::make('total_quantity')->label('Total Kuota')->sortable(),

                TextColumn::make('remaining_quantity')->label('Sisa Kuota')->sortable(),

                TextColumn::make('order_num')->label('Urutan')->sortable(),

                ToggleColumn::make('is_active')->label('Status Aktif'),

                TextColumn::make('created_at')->label('Dibuat')->sortable()
                    ->dateTime()
                    ->toggleable(isToggledHiddenByDefault: true),

                TextColumn::make('updated_at')->label('Diperbarui')->sortable()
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
