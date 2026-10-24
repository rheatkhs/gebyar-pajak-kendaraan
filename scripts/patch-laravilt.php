<?php

/**
 * Patch Laravilt package.json exports and cross-package relative imports for React 19 bundler compatibility.
 */
$vendorDir = dirname(__DIR__) . '/vendor/laravilt';

if (!is_dir($vendorDir)) {
    return;
}

// 1. Ensure multi-level exports in all vendor/laravilt/*/package.json
$pkgJsonFiles = glob("{$vendorDir}/*/package.json");
foreach ($pkgJsonFiles as $file) {
    $content = json_decode(file_get_contents($file), true);
    $content['exports'] = [
        './*' => [
            './resources/react/*.tsx',
            './resources/react/*.ts',
            './resources/react/*',
        ],
        './*/*' => [
            './resources/react/*/*.tsx',
            './resources/react/*/*.ts',
            './resources/react/*/*',
        ],
        './*/*/*' => [
            './resources/react/*/*/*.tsx',
            './resources/react/*/*/*.ts',
            './resources/react/*/*/*',
        ],
        '.' => './resources/react/index.ts',
    ];
    file_put_contents($file, json_encode($content, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES));
}

// 2. Convert internal @laravilt/* imports inside vendor/laravilt to exact relative paths
$iterator = new RecursiveIteratorIterator(new RecursiveDirectoryIterator($vendorDir));
foreach ($iterator as $file) {
    if (!$file->isFile()) {
        continue;
    }
    $ext = $file->getExtension();
    if (!in_array($ext, ['ts', 'tsx'])) {
        continue;
    }

    $path = str_replace('\\', '/', $file->getPathname());
    if (!preg_match('#vendor/laravilt/([^/]+)/resources/react/(.*)$#', $path, $m)) {
        continue;
    }

    $sub = $m[2];
    $depth = substr_count($sub, '/') + 3;
    $dots = str_repeat('../', $depth);

    $content = file_get_contents($path);
    $newContent = preg_replace_callback(
        "#[\x27\x22]@laravilt/([^/\x27\x22]+)(?:/([^\x27\x22]+))?[\x27\x22]#",
        function ($matches) use ($dots) {
            $targetPkg = $matches[1];
            $targetSub = isset($matches[2]) ? '/' . $matches[2] : '';
            return '"' . $dots . $targetPkg . '/resources/react' . $targetSub . '"';
        },
        $content
    );

    if ($newContent !== $content) {
        file_put_contents($path, $newContent);
    }
}
