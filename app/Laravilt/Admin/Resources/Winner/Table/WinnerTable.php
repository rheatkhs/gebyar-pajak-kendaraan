<?php

namespace App\Laravilt\Admin\Resources\Winner\Table;

use Laravilt\Actions\Action;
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
                TextColumn::make('id')->label('ID')->sortable()
                    ->toggleable(isToggledHiddenByDefault: true),

                TextColumn::make('prize.name')
                    ->label('Hadiah')->sortable(),

                TextColumn::make('tnkb')
                    ->label('Plat Nomor (TNKB)')->sortable(),

                TextColumn::make('nama_pemilik')
                    ->label('Nama Pemenang')->sortable(),

                TextColumn::make('alamat')
                    ->label('Alamat')->sortable(),

                TextColumn::make('prize_category')
                    ->label('Kategori')->sortable(),

                TextColumn::make('drawn_at')
                    ->label('Waktu Pengundian')->sortable()
                    ->dateTime(),

                ToggleColumn::make('is_confirmed')
                    ->label('Disahkan / Sah'),

                // Removed bast_action text column

                TextColumn::make('notes')
                    ->label('Catatan Saksi')->sortable()
                    ->toggleable(isToggledHiddenByDefault: true),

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
                Action::make('print_bast')
                    ->label('Cetak BAST')
                    ->tooltip('Cetak Berita Acara Penyerahan (BAST)')
                    ->icon('Printer')
                    ->color('success')
                    ->url(fn ($record) => route('operator.winner.bast', $record))
                    ->openUrlInNewTab(true)
                    ->method('GET'),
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
