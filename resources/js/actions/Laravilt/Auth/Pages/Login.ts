import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../../wayfinder'
/**
* @see \Laravilt\Auth\Pages\Login::create
 * @see vendor/laravilt/auth/src/Pages/Login.php:403
 * @route '/admin/login'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/admin/login',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Laravilt\Auth\Pages\Login::create
 * @see vendor/laravilt/auth/src/Pages/Login.php:403
 * @route '/admin/login'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \Laravilt\Auth\Pages\Login::create
 * @see vendor/laravilt/auth/src/Pages/Login.php:403
 * @route '/admin/login'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})
/**
* @see \Laravilt\Auth\Pages\Login::create
 * @see vendor/laravilt/auth/src/Pages/Login.php:403
 * @route '/admin/login'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

/**
* @see \Laravilt\Auth\Pages\Login::store
 * @see vendor/laravilt/auth/src/Pages/Login.php:202
 * @route '/admin/login'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/admin/login',
} satisfies RouteDefinition<["post"]>

/**
* @see \Laravilt\Auth\Pages\Login::store
 * @see vendor/laravilt/auth/src/Pages/Login.php:202
 * @route '/admin/login'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \Laravilt\Auth\Pages\Login::store
 * @see vendor/laravilt/auth/src/Pages/Login.php:202
 * @route '/admin/login'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \Laravilt\Auth\Pages\Login::destroy
 * @see vendor/laravilt/auth/src/Pages/Login.php:210
 * @route '/admin/logout'
 */
export const destroy = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: destroy.url(options),
    method: 'post',
})

destroy.definition = {
    methods: ["post"],
    url: '/admin/logout',
} satisfies RouteDefinition<["post"]>

/**
* @see \Laravilt\Auth\Pages\Login::destroy
 * @see vendor/laravilt/auth/src/Pages/Login.php:210
 * @route '/admin/logout'
 */
destroy.url = (options?: RouteQueryOptions) => {
    return destroy.definition.url + queryParams(options)
}

/**
* @see \Laravilt\Auth\Pages\Login::destroy
 * @see vendor/laravilt/auth/src/Pages/Login.php:210
 * @route '/admin/logout'
 */
destroy.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: destroy.url(options),
    method: 'post',
})
const Login = { create, store, destroy }

export default Login