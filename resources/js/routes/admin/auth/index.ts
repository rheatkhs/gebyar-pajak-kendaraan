import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../wayfinder'
/**
* @see \Laravilt\Auth\Pages\SetPassword::setPassword
 * @see vendor/laravilt/auth/src/Pages/SetPassword.php:403
 * @route '/admin/set-password'
 */
export const setPassword = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: setPassword.url(options),
    method: 'get',
})

setPassword.definition = {
    methods: ["get","head"],
    url: '/admin/set-password',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Laravilt\Auth\Pages\SetPassword::setPassword
 * @see vendor/laravilt/auth/src/Pages/SetPassword.php:403
 * @route '/admin/set-password'
 */
setPassword.url = (options?: RouteQueryOptions) => {
    return setPassword.definition.url + queryParams(options)
}

/**
* @see \Laravilt\Auth\Pages\SetPassword::setPassword
 * @see vendor/laravilt/auth/src/Pages/SetPassword.php:403
 * @route '/admin/set-password'
 */
setPassword.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: setPassword.url(options),
    method: 'get',
})
/**
* @see \Laravilt\Auth\Pages\SetPassword::setPassword
 * @see vendor/laravilt/auth/src/Pages/SetPassword.php:403
 * @route '/admin/set-password'
 */
setPassword.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: setPassword.url(options),
    method: 'head',
})
const auth = {
    setPassword: Object.assign(setPassword, setPassword),
}

export default auth