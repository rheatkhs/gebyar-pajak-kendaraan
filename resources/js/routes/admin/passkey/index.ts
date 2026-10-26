import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
/**
* @see \Laravilt\Auth\Http\Controllers\PasskeyController::loginOptions
 * @see vendor/laravilt/auth/src/Http/Controllers/PasskeyController.php:103
 * @route '/admin/passkey/login-options'
 */
export const loginOptions = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: loginOptions.url(options),
    method: 'get',
})

loginOptions.definition = {
    methods: ["get","head"],
    url: '/admin/passkey/login-options',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Laravilt\Auth\Http\Controllers\PasskeyController::loginOptions
 * @see vendor/laravilt/auth/src/Http/Controllers/PasskeyController.php:103
 * @route '/admin/passkey/login-options'
 */
loginOptions.url = (options?: RouteQueryOptions) => {
    return loginOptions.definition.url + queryParams(options)
}

/**
* @see \Laravilt\Auth\Http\Controllers\PasskeyController::loginOptions
 * @see vendor/laravilt/auth/src/Http/Controllers/PasskeyController.php:103
 * @route '/admin/passkey/login-options'
 */
loginOptions.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: loginOptions.url(options),
    method: 'get',
})
/**
* @see \Laravilt\Auth\Http\Controllers\PasskeyController::loginOptions
 * @see vendor/laravilt/auth/src/Http/Controllers/PasskeyController.php:103
 * @route '/admin/passkey/login-options'
 */
loginOptions.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: loginOptions.url(options),
    method: 'head',
})

    /**
* @see \Laravilt\Auth\Http\Controllers\PasskeyController::loginOptions
 * @see vendor/laravilt/auth/src/Http/Controllers/PasskeyController.php:103
 * @route '/admin/passkey/login-options'
 */
    const loginOptionsForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: loginOptions.url(options),
        method: 'get',
    })

            /**
* @see \Laravilt\Auth\Http\Controllers\PasskeyController::loginOptions
 * @see vendor/laravilt/auth/src/Http/Controllers/PasskeyController.php:103
 * @route '/admin/passkey/login-options'
 */
        loginOptionsForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: loginOptions.url(options),
            method: 'get',
        })
            /**
* @see \Laravilt\Auth\Http\Controllers\PasskeyController::loginOptions
 * @see vendor/laravilt/auth/src/Http/Controllers/PasskeyController.php:103
 * @route '/admin/passkey/login-options'
 */
        loginOptionsForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: loginOptions.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    loginOptions.form = loginOptionsForm
/**
* @see \Laravilt\Auth\Http\Controllers\PasskeyController::login
 * @see vendor/laravilt/auth/src/Http/Controllers/PasskeyController.php:134
 * @route '/admin/passkey/login'
 */
export const login = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: login.url(options),
    method: 'post',
})

login.definition = {
    methods: ["post"],
    url: '/admin/passkey/login',
} satisfies RouteDefinition<["post"]>

/**
* @see \Laravilt\Auth\Http\Controllers\PasskeyController::login
 * @see vendor/laravilt/auth/src/Http/Controllers/PasskeyController.php:134
 * @route '/admin/passkey/login'
 */
login.url = (options?: RouteQueryOptions) => {
    return login.definition.url + queryParams(options)
}

/**
* @see \Laravilt\Auth\Http\Controllers\PasskeyController::login
 * @see vendor/laravilt/auth/src/Http/Controllers/PasskeyController.php:134
 * @route '/admin/passkey/login'
 */
login.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: login.url(options),
    method: 'post',
})

    /**
* @see \Laravilt\Auth\Http\Controllers\PasskeyController::login
 * @see vendor/laravilt/auth/src/Http/Controllers/PasskeyController.php:134
 * @route '/admin/passkey/login'
 */
    const loginForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: login.url(options),
        method: 'post',
    })

            /**
* @see \Laravilt\Auth\Http\Controllers\PasskeyController::login
 * @see vendor/laravilt/auth/src/Http/Controllers/PasskeyController.php:134
 * @route '/admin/passkey/login'
 */
        loginForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: login.url(options),
            method: 'post',
        })
    
    login.form = loginForm
const passkey = {
    loginOptions: Object.assign(loginOptions, loginOptions),
login: Object.assign(login, login),
}

export default passkey