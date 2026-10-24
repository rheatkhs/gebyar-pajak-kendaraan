<?php

namespace App\Laravilt\Admin\Resources\Participant\Table;

use Laravilt\Actions\BulkActionGroup;
use Laravilt\Actions\DeleteAction;
use Laravilt\Actions\DeleteBulkAction;
use Laravilt\Actions\EditAction;
use Laravilt\Actions\ViewAction;
use Laravilt\Tables\Columns\TextColumn;
use Laravilt\Tables\Columns\ToggleColumn;
use Laravilt\Tables\Table;

class ParticipantTable
{
    public static function configure(Table $table): Table
    {
        return $table
            ->columns([
                TextColumn::make('id')->label('ID')->sortable()
                    ->toggleable(isToggledHiddenByDefault: true),

                TextColumn::make('tnkb')->label('Plat Nomor (TNKB)')->searchable()->sortable(),

                TextColumn::make('nama_pemilik')->label('Nama Pemilik')->searchable()->sortable(),

                TextColumn::make('alamat')->label('Alamat')->searchable()->sortable(),

                ToggleColumn::make('is_winner')->label('Status Pemenang'),

                TextColumn::make('created_at')->label('Didaftarkan')->sortable()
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
