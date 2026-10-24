import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../../wayfinder'
/**
* @see \Laravilt\Auth\Pages\ForgotPassword::create
 * @see vendor/laravilt/auth/src/Pages/ForgotPassword.php:403
 * @route '/admin/forgot-password'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/admin/forgot-password',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Laravilt\Auth\Pages\ForgotPassword::create
 * @see vendor/laravilt/auth/src/Pages/ForgotPassword.php:403
 * @route '/admin/forgot-password'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \Laravilt\Auth\Pages\ForgotPassword::create
 * @see vendor/laravilt/auth/src/Pages/ForgotPassword.php:403
 * @route '/admin/forgot-password'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})
/**
* @see \Laravilt\Auth\Pages\ForgotPassword::create
 * @see vendor/laravilt/auth/src/Pages/ForgotPassword.php:403
 * @route '/admin/forgot-password'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

/**
* @see \Laravilt\Auth\Pages\ForgotPassword::store
 * @see vendor/laravilt/auth/src/Pages/ForgotPassword.php:43
 * @route '/admin/forgot-password'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/admin/forgot-password',
} satisfies RouteDefinition<["post"]>

/**
* @see \Laravilt\Auth\Pages\ForgotPassword::store
 * @see vendor/laravilt/auth/src/Pages/ForgotPassword.php:43
 * @route '/admin/forgot-password'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \Laravilt\Auth\Pages\ForgotPassword::store
 * @see vendor/laravilt/auth/src/Pages/ForgotPassword.php:43
 * @route '/admin/forgot-password'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})
const ForgotPassword = { create, store }

export default ForgotPassword