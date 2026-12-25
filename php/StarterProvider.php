<?php

declare(strict_types=1);

namespace Starter;

use Illuminate\Translation\FileLoader;
use Pterodactyl\Extensions\ExtensionProvider;

final class StarterProvider extends ExtensionProvider
{
    public function boot(): void
    {
        $this->loadExtensionTranslations();
        // The activity log of the panel only reads its own language files. This adds ours: resources/activity/<language>/activity.php.
        $loader = $this->app->make('translator')->getLoader();
        if ($loader instanceof FileLoader) {
            $loader->addPath($this->extensionPath('resources', 'activity'));
        }
        $this->registerPermissions('What people may do with Starter.', ['view' => 'Open the page.']);
        // Only for our own addresses: routes nobody asks for make every page of the panel slower.
        if (OwnRoutes::needed($this->id())) {
            $this->registerApiRoutes();
        }
    }
}
