import * as LucideIcons from 'lucide-react';
import { icons, type LucideIcon } from 'lucide-react';

const namespace = LucideIcons as unknown as Record<string, unknown>;

function lookup(name: string): LucideIcon | null {
    if (name in icons) {
        return icons[name as keyof typeof icons];
    }

    if (name === 'Icon') {
        return null;
    }

    const candidate = namespace[name];

    if (candidate && typeof candidate === 'object' && '$$typeof' in candidate) {
        return candidate as LucideIcon;
    }

    return null;
}

export function resolveIcon(name: string | null | undefined): LucideIcon | null {
    if (!name || typeof name !== 'string') {
        return null;
    }

    const cleaned = name
        .trim()
        .replace(/^heroicon-[osm]-/, '')
        .replace(/^lucide[-:]/i, '');

    const direct = lookup(cleaned);
    if (direct) {
        return direct;
    }

    const pascal = cleaned
        .split(/[-_\s.]+/)
        .filter(Boolean)
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join('');

    const fromPascal = lookup(pascal);
    if (fromPascal) {
        return fromPascal;
    }

    const withoutIconSuffix = pascal.replace(/Icon$/, '');
    return lookup(withoutIconSuffix);
}
