import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../../wayfinder'
/**
* @see \Laravilt\Auth\Pages\Profile::create
 * @see vendor/laravilt/auth/src/Pages/Profile.php:403
 * @route '/admin/settings/profile'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/admin/settings/profile',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Laravilt\Auth\Pages\Profile::create
 * @see vendor/laravilt/auth/src/Pages/Profile.php:403
 * @route '/admin/settings/profile'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \Laravilt\Auth\Pages\Profile::create
 * @see vendor/laravilt/auth/src/Pages/Profile.php:403
 * @route '/admin/settings/profile'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})
/**
* @see \Laravilt\Auth\Pages\Profile::create
 * @see vendor/laravilt/auth/src/Pages/Profile.php:403
 * @route '/admin/settings/profile'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})
const Profile = { create }

export default Profile