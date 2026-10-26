import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../wayfinder'
/**
* @see \Laravilt\Auth\Pages\SetPassword::create
 * @see vendor/laravilt/auth/src/Pages/SetPassword.php:403
 * @route '/admin/set-password'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/admin/set-password',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Laravilt\Auth\Pages\SetPassword::create
 * @see vendor/laravilt/auth/src/Pages/SetPassword.php:403
 * @route '/admin/set-password'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \Laravilt\Auth\Pages\SetPassword::create
 * @see vendor/laravilt/auth/src/Pages/SetPassword.php:403
 * @route '/admin/set-password'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})
/**
* @see \Laravilt\Auth\Pages\SetPassword::create
 * @see vendor/laravilt/auth/src/Pages/SetPassword.php:403
 * @route '/admin/set-password'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

    /**
* @see \Laravilt\Auth\Pages\SetPassword::create
 * @see vendor/laravilt/auth/src/Pages/SetPassword.php:403
 * @route '/admin/set-password'
 */
    const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: create.url(options),
        method: 'get',
    })

            /**
* @see \Laravilt\Auth\Pages\SetPassword::create
 * @see vendor/laravilt/auth/src/Pages/SetPassword.php:403
 * @route '/admin/set-password'
 */
        createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url(options),
            method: 'get',
        })
            /**
* @see \Laravilt\Auth\Pages\SetPassword::create
 * @see vendor/laravilt/auth/src/Pages/SetPassword.php:403
 * @route '/admin/set-password'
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
const SetPassword = { create }

export default SetPassword