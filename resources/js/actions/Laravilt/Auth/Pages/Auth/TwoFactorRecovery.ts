import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../../wayfinder'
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
* @see \Laravilt\Auth\Pages\Auth\TwoFactorRecovery::create
 * @see vendor/laravilt/auth/src/Pages/Auth/TwoFactorRecovery.php:403
 * @route '/admin/two-factor/recovery'
 */
    const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: create.url(options),
        method: 'get',
    })

            /**
* @see \Laravilt\Auth\Pages\Auth\TwoFactorRecovery::create
 * @see vendor/laravilt/auth/src/Pages/Auth/TwoFactorRecovery.php:403
 * @route '/admin/two-factor/recovery'
 */
        createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url(options),
            method: 'get',
        })
            /**
* @see \Laravilt\Auth\Pages\Auth\TwoFactorRecovery::create
 * @see vendor/laravilt/auth/src/Pages/Auth/TwoFactorRecovery.php:403
 * @route '/admin/two-factor/recovery'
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

    /**
* @see \Laravilt\Auth\Pages\Auth\TwoFactorRecovery::store
 * @see vendor/laravilt/auth/src/Pages/Auth/TwoFactorRecovery.php:40
 * @route '/admin/two-factor/recovery'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \Laravilt\Auth\Pages\Auth\TwoFactorRecovery::store
 * @see vendor/laravilt/auth/src/Pages/Auth/TwoFactorRecovery.php:40
 * @route '/admin/two-factor/recovery'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
const TwoFactorRecovery = { create, store }

export default TwoFactorRecovery