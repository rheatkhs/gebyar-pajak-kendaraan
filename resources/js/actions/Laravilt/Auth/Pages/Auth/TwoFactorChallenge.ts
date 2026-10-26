import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../../wayfinder'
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
* @see \Laravilt\Auth\Pages\Auth\TwoFactorChallenge::create
 * @see vendor/laravilt/auth/src/Pages/Auth/TwoFactorChallenge.php:48
 * @route '/admin/two-factor/challenge'
 */
    const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: create.url(options),
        method: 'get',
    })

            /**
* @see \Laravilt\Auth\Pages\Auth\TwoFactorChallenge::create
 * @see vendor/laravilt/auth/src/Pages/Auth/TwoFactorChallenge.php:48
 * @route '/admin/two-factor/challenge'
 */
        createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url(options),
            method: 'get',
        })
            /**
* @see \Laravilt\Auth\Pages\Auth\TwoFactorChallenge::create
 * @see vendor/laravilt/auth/src/Pages/Auth/TwoFactorChallenge.php:48
 * @route '/admin/two-factor/challenge'
 */
        createForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    create.form = createForm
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
* @see \Laravilt\Auth\Pages\Auth\TwoFactorChallenge::store
 * @see vendor/laravilt/auth/src/Pages/Auth/TwoFactorChallenge.php:92
 * @route '/admin/two-factor/challenge'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \Laravilt\Auth\Pages\Auth\TwoFactorChallenge::store
 * @see vendor/laravilt/auth/src/Pages/Auth/TwoFactorChallenge.php:92
 * @route '/admin/two-factor/challenge'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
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

    /**
* @see \Laravilt\Auth\Pages\Auth\TwoFactorChallenge::resend
 * @see vendor/laravilt/auth/src/Pages/Auth/TwoFactorChallenge.php:259
 * @route '/admin/two-factor/resend'
 */
    const resendForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: resend.url(options),
        method: 'post',
    })

            /**
* @see \Laravilt\Auth\Pages\Auth\TwoFactorChallenge::resend
 * @see vendor/laravilt/auth/src/Pages/Auth/TwoFactorChallenge.php:259
 * @route '/admin/two-factor/resend'
 */
        resendForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: resend.url(options),
            method: 'post',
        })
    
    resend.form = resendForm
const TwoFactorChallenge = { create, store, resend }

export default TwoFactorChallenge