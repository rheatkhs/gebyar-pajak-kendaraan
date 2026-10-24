<?php

namespace App\Providers\Laravilt;

use Laravilt\Panel\Panel;
use Laravilt\Panel\PanelProvider;

class AdminPanelProvider extends PanelProvider
{
    /**
     * Configure the panel.
     */
    public function panel(Panel $panel): Panel
    {
        return $panel
            ->id('admin')
            ->path('admin')
            ->brandName('Gebyar Pajak Kendaraan')
            ->discoverAutomatically()
            ->login()
            ->passwordReset()
            ->profile()
            ->databaseNotifications()
            ->middleware(['web', 'auth'])
            ->authMiddleware(['auth']);
    }
}
