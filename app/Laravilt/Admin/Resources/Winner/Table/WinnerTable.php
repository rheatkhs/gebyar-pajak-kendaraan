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

                TextColumn::make('bast_action')
                    ->label('Cetak BAST')
                    ->html()
                    ->formatStateUsing(function ($state, $record) {
                        $url = route('operator.winner.bast', $record);

                        return '<a href="'.$url.'" target="_blank" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-xs transition-colors">'
                            .'<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 6 2 18 2 18 9"></polyline><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect x="6" y="14" width="12" height="8"></rect></svg>'
                            .'Cetak BAST</a>';
                    }),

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
