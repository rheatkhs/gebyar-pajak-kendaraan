import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../wayfinder'
/**
* @see \Laravilt\Auth\Clusters\Settings::create
 * @see vendor/laravilt/auth/src/Clusters/Settings.php:39
 * @route '/admin/settings'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/admin/settings',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Laravilt\Auth\Clusters\Settings::create
 * @see vendor/laravilt/auth/src/Clusters/Settings.php:39
 * @route '/admin/settings'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \Laravilt\Auth\Clusters\Settings::create
 * @see vendor/laravilt/auth/src/Clusters/Settings.php:39
 * @route '/admin/settings'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})
/**
* @see \Laravilt\Auth\Clusters\Settings::create
 * @see vendor/laravilt/auth/src/Clusters/Settings.php:39
 * @route '/admin/settings'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

    /**
* @see \Laravilt\Auth\Clusters\Settings::create
 * @see vendor/laravilt/auth/src/Clusters/Settings.php:39
 * @route '/admin/settings'
 */
    const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: create.url(options),
        method: 'get',
    })

            /**
* @see \Laravilt\Auth\Clusters\Settings::create
 * @see vendor/laravilt/auth/src/Clusters/Settings.php:39
 * @route '/admin/settings'
 */
        createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url(options),
            method: 'get',
        })
            /**
* @see \Laravilt\Auth\Clusters\Settings::create
 * @see vendor/laravilt/auth/src/Clusters/Settings.php:39
 * @route '/admin/settings'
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
const Settings = { create }

export default Settings