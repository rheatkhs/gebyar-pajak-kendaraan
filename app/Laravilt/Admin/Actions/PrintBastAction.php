<?php

namespace App\Laravilt\Admin\Actions;

use Laravilt\Actions\Action;

class PrintBastAction extends Action
{
    protected function setUp(): void
    {
        $this->name('print_bast');
        $this->label('Cetak BAST');
        $this->tooltip('Cetak Berita Acara Penyerahan (BAST)');
        $this->icon('Printer');
        $this->openUrlInNewTab(true);
        $this->method('GET');
    }

    public function resolveRecordContext(mixed $recordId): static
    {
        $this->url(route('operator.winner.bast', $recordId));

        return $this;
    }
}
