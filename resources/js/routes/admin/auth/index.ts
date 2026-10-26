import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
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

    /**
* @see \Laravilt\Auth\Pages\SetPassword::setPassword
 * @see vendor/laravilt/auth/src/Pages/SetPassword.php:403
 * @route '/admin/set-password'
 */
    const setPasswordForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: setPassword.url(options),
        method: 'get',
    })

            /**
* @see \Laravilt\Auth\Pages\SetPassword::setPassword
 * @see vendor/laravilt/auth/src/Pages/SetPassword.php:403
 * @route '/admin/set-password'
 */
        setPasswordForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: setPassword.url(options),
            method: 'get',
        })
            /**
* @see \Laravilt\Auth\Pages\SetPassword::setPassword
 * @see vendor/laravilt/auth/src/Pages/SetPassword.php:403
 * @route '/admin/set-password'
 */
        setPasswordForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: setPassword.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    setPassword.form = setPasswordForm
const auth = {
    setPassword: Object.assign(setPassword, setPassword),
}

export default auth