import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../../../wayfinder'
/**
* @see \Laravilt\Auth\Pages\Profile\ChangePassword::create
 * @see vendor/laravilt/auth/src/Pages/Profile/ChangePassword.php:403
 * @route '/admin/settings/change-password'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/admin/settings/change-password',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Laravilt\Auth\Pages\Profile\ChangePassword::create
 * @see vendor/laravilt/auth/src/Pages/Profile/ChangePassword.php:403
 * @route '/admin/settings/change-password'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \Laravilt\Auth\Pages\Profile\ChangePassword::create
 * @see vendor/laravilt/auth/src/Pages/Profile/ChangePassword.php:403
 * @route '/admin/settings/change-password'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})
/**
* @see \Laravilt\Auth\Pages\Profile\ChangePassword::create
 * @see vendor/laravilt/auth/src/Pages/Profile/ChangePassword.php:403
 * @route '/admin/settings/change-password'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})
const ChangePassword = { create }

export default ChangePassword