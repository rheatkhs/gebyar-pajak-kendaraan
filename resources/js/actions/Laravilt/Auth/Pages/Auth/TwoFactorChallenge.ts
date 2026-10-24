import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../../../wayfinder'
/**
* @see \Laravilt\Auth\Pages\Auth\TwoFactorChallenge::create
 * @see vendor/laravilt/auth/src/Pages/Auth/TwoFactorChallenge.php:48
 * @route '/admin/two-factor/challenge'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/admin/two-factor/challenge',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Laravilt\Auth\Pages\Auth\TwoFactorChallenge::create
 * @see vendor/laravilt/auth/src/Pages/Auth/TwoFactorChallenge.php:48
 * @route '/admin/two-factor/challenge'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \Laravilt\Auth\Pages\Auth\TwoFactorChallenge::create
 * @see vendor/laravilt/auth/src/Pages/Auth/TwoFactorChallenge.php:48
 * @route '/admin/two-factor/challenge'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})
/**
* @see \Laravilt\Auth\Pages\Auth\TwoFactorChallenge::create
 * @see vendor/laravilt/auth/src/Pages/Auth/TwoFactorChallenge.php:48
 * @route '/admin/two-factor/challenge'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

/**
* @see \Laravilt\Auth\Pages\Auth\TwoFactorChallenge::store
 * @see vendor/laravilt/auth/src/Pages/Auth/TwoFactorChallenge.php:92
 * @route '/admin/two-factor/challenge'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/admin/two-factor/challenge',
} satisfies RouteDefinition<["post"]>

/**
* @see \Laravilt\Auth\Pages\Auth\TwoFactorChallenge::store
 * @see vendor/laravilt/auth/src/Pages/Auth/TwoFactorChallenge.php:92
 * @route '/admin/two-factor/challenge'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \Laravilt\Auth\Pages\Auth\TwoFactorChallenge::store
 * @see vendor/laravilt/auth/src/Pages/Auth/TwoFactorChallenge.php:92
 * @route '/admin/two-factor/challenge'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \Laravilt\Auth\Pages\Auth\TwoFactorChallenge::resend
 * @see vendor/laravilt/auth/src/Pages/Auth/TwoFactorChallenge.php:259
 * @route '/admin/two-factor/resend'
 */
export const resend = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: resend.url(options),
    method: 'post',
})

resend.definition = {
    methods: ["post"],
    url: '/admin/two-factor/resend',
} satisfies RouteDefinition<["post"]>

/**
* @see \Laravilt\Auth\Pages\Auth\TwoFactorChallenge::resend
 * @see vendor/laravilt/auth/src/Pages/Auth/TwoFactorChallenge.php:259
 * @route '/admin/two-factor/resend'
 */
resend.url = (options?: RouteQueryOptions) => {
    return resend.definition.url + queryParams(options)
}

/**
* @see \Laravilt\Auth\Pages\Auth\TwoFactorChallenge::resend
 * @see vendor/laravilt/auth/src/Pages/Auth/TwoFactorChallenge.php:259
 * @route '/admin/two-factor/resend'
 */
resend.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: resend.url(options),
    method: 'post',
})
const TwoFactorChallenge = { create, store, resend }

export default TwoFactorChallenge