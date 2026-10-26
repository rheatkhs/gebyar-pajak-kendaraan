import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../wayfinder'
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
* @see \Laravilt\Auth\Pages\ForgotPassword::create
 * @see vendor/laravilt/auth/src/Pages/ForgotPassword.php:403
 * @route '/admin/forgot-password'
 */
    const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: create.url(options),
        method: 'get',
    })

            /**
* @see \Laravilt\Auth\Pages\ForgotPassword::create
 * @see vendor/laravilt/auth/src/Pages/ForgotPassword.php:403
 * @route '/admin/forgot-password'
 */
        createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url(options),
            method: 'get',
        })
            /**
* @see \Laravilt\Auth\Pages\ForgotPassword::create
 * @see vendor/laravilt/auth/src/Pages/ForgotPassword.php:403
 * @route '/admin/forgot-password'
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

    /**
* @see \Laravilt\Auth\Pages\ForgotPassword::store
 * @see vendor/laravilt/auth/src/Pages/ForgotPassword.php:43
 * @route '/admin/forgot-password'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \Laravilt\Auth\Pages\ForgotPassword::store
 * @see vendor/laravilt/auth/src/Pages/ForgotPassword.php:43
 * @route '/admin/forgot-password'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
const ForgotPassword = { create, store }

export default ForgotPassword