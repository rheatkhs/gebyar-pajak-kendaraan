import { usePage } from '@inertiajs/react';
import { useCallback, useEffect, useMemo } from 'react';

export interface Localization {
    locale: string;
    timezone: string;
    direction: 'ltr' | 'rtl';
    isRtl: boolean;
}

export interface Translations {
    [key: string]: string | Translations;
}

type Replacements = Record<string, string | number>;

const defaultLocalization: Localization = {
    locale: 'id',
    timezone: 'Asia/Jakarta',
    direction: 'ltr',
    isRtl: false,
};

const translationsCache: Record<string, Translations> = {};

function getNestedValue(obj: Translations, path: string): string | undefined {
    if (path in obj && typeof obj[path] === 'string') {
        return obj[path] as string;
    }

    const keys = path.split('.');
    let current: string | Translations | undefined = obj;

    for (const key of keys) {
        if (typeof current !== 'object' || current === null) {
            return undefined;
        }
        current = (current as Translations)[key];
    }

    return typeof current === 'string' ? current : undefined;
}

function replacePlaceholders(str: string, replacements: Replacements): string {
    return str.replace(/:(\w+)/g, (_, key: string) => {
        return String(replacements[key] ?? `:${key}`);
    });
}

export function useLocalization() {
    const page = usePage();
    const props = (page.props || {}) as Record<string, unknown>;

    const localization: Localization = (props.localization as Localization | undefined) ?? defaultLocalization;
    const { locale, timezone, direction, isRtl } = localization;

    useEffect(() => {
        if (typeof document !== 'undefined') {
            document.documentElement.lang = locale;
            document.documentElement.dir = direction;
        }
    }, [locale, direction]);

    const translations: Translations = useMemo(
        () => (props.translations as Translations | undefined) ?? translationsCache[locale] ?? {},
        [props.translations, locale],
    );

    const trans = useCallback(
        (key: string, replacements: Replacements = {}): string => {
            const value = getNestedValue(translations, key);

            if (value === undefined) {
                return replacePlaceholders(key, replacements);
            }

            return replacePlaceholders(value, replacements);
        },
        [translations],
    );

    const hasTranslation = useCallback(
        (key: string): boolean => getNestedValue(translations, key) !== undefined,
        [translations],
    );

    return {
        locale,
        timezone,
        direction,
        isRtl,
        localization,
        translations,
        trans,
        __: trans,
        hasTranslation,
    };
}

export function setTranslations(locale: string, translations: Translations): void {
    translationsCache[locale] = translations;
}

export function trans(key: string, replacements: Replacements = {}): string {
    const locale = defaultLocalization.locale;
    const translations = translationsCache[locale] ?? {};
    const value = getNestedValue(translations, key);

    if (value === undefined) {
        return replacePlaceholders(key, replacements);
    }

    return replacePlaceholders(value, replacements);
}

export const __ = trans;
