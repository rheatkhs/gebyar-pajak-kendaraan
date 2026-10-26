import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \Laravilt\Auth\Http\Controllers\MagicLinkController::send
 * @see vendor/laravilt/auth/src/Http/Controllers/MagicLinkController.php:22
 * @route '/admin/magic-link/send'
 */
export const send = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: send.url(options),
    method: 'post',
})

send.definition = {
    methods: ["post"],
    url: '/admin/magic-link/send',
} satisfies RouteDefinition<["post"]>

/**
* @see \Laravilt\Auth\Http\Controllers\MagicLinkController::send
 * @see vendor/laravilt/auth/src/Http/Controllers/MagicLinkController.php:22
 * @route '/admin/magic-link/send'
 */
send.url = (options?: RouteQueryOptions) => {
    return send.definition.url + queryParams(options)
}

/**
* @see \Laravilt\Auth\Http\Controllers\MagicLinkController::send
 * @see vendor/laravilt/auth/src/Http/Controllers/MagicLinkController.php:22
 * @route '/admin/magic-link/send'
 */
send.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: send.url(options),
    method: 'post',
})

    /**
* @see \Laravilt\Auth\Http\Controllers\MagicLinkController::send
 * @see vendor/laravilt/auth/src/Http/Controllers/MagicLinkController.php:22
 * @route '/admin/magic-link/send'
 */
    const sendForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: send.url(options),
        method: 'post',
    })

            /**
* @see \Laravilt\Auth\Http\Controllers\MagicLinkController::send
 * @see vendor/laravilt/auth/src/Http/Controllers/MagicLinkController.php:22
 * @route '/admin/magic-link/send'
 */
        sendForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: send.url(options),
            method: 'post',
        })
    
    send.form = sendForm
/**
* @see \Laravilt\Auth\Http\Controllers\MagicLinkController::verify
 * @see vendor/laravilt/auth/src/Http/Controllers/MagicLinkController.php:82
 * @route '/admin/magic-link/verify/{token}'
 */
export const verify = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: verify.url(args, options),
    method: 'get',
})

verify.definition = {
    methods: ["get","head"],
    url: '/admin/magic-link/verify/{token}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Laravilt\Auth\Http\Controllers\MagicLinkController::verify
 * @see vendor/laravilt/auth/src/Http/Controllers/MagicLinkController.php:82
 * @route '/admin/magic-link/verify/{token}'
 */
verify.url = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { token: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    token: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        token: args.token,
                }

    return verify.definition.url
            .replace('{token}', parsedArgs.token.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Laravilt\Auth\Http\Controllers\MagicLinkController::verify
 * @see vendor/laravilt/auth/src/Http/Controllers/MagicLinkController.php:82
 * @route '/admin/magic-link/verify/{token}'
 */
verify.get = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: verify.url(args, options),
    method: 'get',
})
/**
* @see \Laravilt\Auth\Http\Controllers\MagicLinkController::verify
 * @see vendor/laravilt/auth/src/Http/Controllers/MagicLinkController.php:82
 * @route '/admin/magic-link/verify/{token}'
 */
verify.head = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: verify.url(args, options),
    method: 'head',
})

    /**
* @see \Laravilt\Auth\Http\Controllers\MagicLinkController::verify
 * @see vendor/laravilt/auth/src/Http/Controllers/MagicLinkController.php:82
 * @route '/admin/magic-link/verify/{token}'
 */
    const verifyForm = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: verify.url(args, options),
        method: 'get',
    })

            /**
* @see \Laravilt\Auth\Http\Controllers\MagicLinkController::verify
 * @see vendor/laravilt/auth/src/Http/Controllers/MagicLinkController.php:82
 * @route '/admin/magic-link/verify/{token}'
 */
        verifyForm.get = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: verify.url(args, options),
            method: 'get',
        })
            /**
* @see \Laravilt\Auth\Http\Controllers\MagicLinkController::verify
 * @see vendor/laravilt/auth/src/Http/Controllers/MagicLinkController.php:82
 * @route '/admin/magic-link/verify/{token}'
 */
        verifyForm.head = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: verify.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    verify.form = verifyForm
const magicLink = {
    send: Object.assign(send, send),
verify: Object.assign(verify, verify),
}

export default magicLink