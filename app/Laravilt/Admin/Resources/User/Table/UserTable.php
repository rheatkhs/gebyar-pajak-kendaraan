<?php

namespace App\Laravilt\Admin\Resources\User\Table;

use Laravilt\Actions\BulkActionGroup;
use Laravilt\Actions\DeleteAction;
use Laravilt\Actions\DeleteBulkAction;
use Laravilt\Actions\EditAction;
use Laravilt\Actions\ViewAction;
use Laravilt\Tables\Columns\TextColumn;
use Laravilt\Tables\Columns\ToggleColumn;
use Laravilt\Tables\Table;

class UserTable
{
    public static function configure(Table $table): Table
    {
        return $table
            ->columns([
                TextColumn::make('id')->label('ID')->sortable()
                    ->toggleable(isToggledHiddenByDefault: true),

                TextColumn::make('name')->label('Nama Lengkap')->searchable()->sortable(),

                TextColumn::make('email')->label('Email')->searchable()->sortable(),

                TextColumn::make('locale')->label('Bahasa')->sortable(),

                TextColumn::make('timezone')->label('Zona Waktu')->sortable(),

                TextColumn::make('email_verified_at')->label('Waktu Verifikasi')->sortable()
                    ->dateTime(),

                ToggleColumn::make('two_factor_enabled')->label('2FA Aktif'),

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
