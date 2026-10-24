import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../../../wayfinder'
/**
* @see \Laravilt\Auth\Pages\Auth\TwoFactorRecovery::create
 * @see vendor/laravilt/auth/src/Pages/Auth/TwoFactorRecovery.php:403
 * @route '/admin/two-factor/recovery'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/admin/two-factor/recovery',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Laravilt\Auth\Pages\Auth\TwoFactorRecovery::create
 * @see vendor/laravilt/auth/src/Pages/Auth/TwoFactorRecovery.php:403
 * @route '/admin/two-factor/recovery'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \Laravilt\Auth\Pages\Auth\TwoFactorRecovery::create
 * @see vendor/laravilt/auth/src/Pages/Auth/TwoFactorRecovery.php:403
 * @route '/admin/two-factor/recovery'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})
/**
* @see \Laravilt\Auth\Pages\Auth\TwoFactorRecovery::create
 * @see vendor/laravilt/auth/src/Pages/Auth/TwoFactorRecovery.php:403
 * @route '/admin/two-factor/recovery'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

/**
* @see \Laravilt\Auth\Pages\Auth\TwoFactorRecovery::store
 * @see vendor/laravilt/auth/src/Pages/Auth/TwoFactorRecovery.php:40
 * @route '/admin/two-factor/recovery'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/admin/two-factor/recovery',
} satisfies RouteDefinition<["post"]>

/**
* @see \Laravilt\Auth\Pages\Auth\TwoFactorRecovery::store
 * @see vendor/laravilt/auth/src/Pages/Auth/TwoFactorRecovery.php:40
 * @route '/admin/two-factor/recovery'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \Laravilt\Auth\Pages\Auth\TwoFactorRecovery::store
 * @see vendor/laravilt/auth/src/Pages/Auth/TwoFactorRecovery.php:40
 * @route '/admin/two-factor/recovery'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})
const TwoFactorRecovery = { create, store }

export default TwoFactorRecovery