import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
/**
* @see \Laravilt\Panel\Http\Controllers\SelectOptionsController::search
 * @see vendor/laravilt/panel/src/Http/Controllers/SelectOptionsController.php:179
 * @route '/admin/_select/search'
 */
export const search = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: search.url(options),
    method: 'get',
})

search.definition = {
    methods: ["get","head"],
    url: '/admin/_select/search',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Laravilt\Panel\Http\Controllers\SelectOptionsController::search
 * @see vendor/laravilt/panel/src/Http/Controllers/SelectOptionsController.php:179
 * @route '/admin/_select/search'
 */
search.url = (options?: RouteQueryOptions) => {
    return search.definition.url + queryParams(options)
}

/**
* @see \Laravilt\Panel\Http\Controllers\SelectOptionsController::search
 * @see vendor/laravilt/panel/src/Http/Controllers/SelectOptionsController.php:179
 * @route '/admin/_select/search'
 */
search.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: search.url(options),
    method: 'get',
})
/**
* @see \Laravilt\Panel\Http\Controllers\SelectOptionsController::search
 * @see vendor/laravilt/panel/src/Http/Controllers/SelectOptionsController.php:179
 * @route '/admin/_select/search'
 */
search.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: search.url(options),
    method: 'head',
})

    /**
* @see \Laravilt\Panel\Http\Controllers\SelectOptionsController::search
 * @see vendor/laravilt/panel/src/Http/Controllers/SelectOptionsController.php:179
 * @route '/admin/_select/search'
 */
    const searchForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: search.url(options),
        method: 'get',
    })

            /**
* @see \Laravilt\Panel\Http\Controllers\SelectOptionsController::search
 * @see vendor/laravilt/panel/src/Http/Controllers/SelectOptionsController.php:179
 * @route '/admin/_select/search'
 */
        searchForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: search.url(options),
            method: 'get',
        })
            /**
* @see \Laravilt\Panel\Http\Controllers\SelectOptionsController::search
 * @see vendor/laravilt/panel/src/Http/Controllers/SelectOptionsController.php:179
 * @route '/admin/_select/search'
 */
        searchForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: search.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    search.form = searchForm
/**
* @see \Laravilt\Panel\Http\Controllers\SelectOptionsController::options
 * @see vendor/laravilt/panel/src/Http/Controllers/SelectOptionsController.php:279
 * @route '/admin/_select/options'
 */
export const options = (routeOptions?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: options.url(routeOptions),
    method: 'get',
})

options.definition = {
    methods: ["get","head"],
    url: '/admin/_select/options',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Laravilt\Panel\Http\Controllers\SelectOptionsController::options
 * @see vendor/laravilt/panel/src/Http/Controllers/SelectOptionsController.php:279
 * @route '/admin/_select/options'
 */
options.url = (routeOptions?: RouteQueryOptions) => {
    return options.definition.url
 + queryParams(routeOptions)
}

/**
* @see \Laravilt\Panel\Http\Controllers\SelectOptionsController::options
 * @see vendor/laravilt/panel/src/Http/Controllers/SelectOptionsController.php:279
 * @route '/admin/_select/options'
 */
options.get = (routeOptions?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: options.url(routeOptions),
    method: 'get',
})
/**
* @see \Laravilt\Panel\Http\Controllers\SelectOptionsController::options
 * @see vendor/laravilt/panel/src/Http/Controllers/SelectOptionsController.php:279
 * @route '/admin/_select/options'
 */
options.head = (routeOptions?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: options.url(routeOptions),
    method: 'head',
})

    /**
* @see \Laravilt\Panel\Http\Controllers\SelectOptionsController::options
 * @see vendor/laravilt/panel/src/Http/Controllers/SelectOptionsController.php:279
 * @route '/admin/_select/options'
 */
    const optionsForm = (routeOptions?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: options.url(
            
                            routeOptions
                   ),
        method: 'get',
    })

            /**
* @see \Laravilt\Panel\Http\Controllers\SelectOptionsController::options
 * @see vendor/laravilt/panel/src/Http/Controllers/SelectOptionsController.php:279
 * @route '/admin/_select/options'
 */
        optionsForm.get = (routeOptions?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: options.url(
                
                                routeOptions
                           ),
            method: 'get',
        })
            /**
* @see \Laravilt\Panel\Http\Controllers\SelectOptionsController::options
 * @see vendor/laravilt/panel/src/Http/Controllers/SelectOptionsController.php:279
 * @route '/admin/_select/options'
 */
        optionsForm.head = (routeOptions?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: options.url({
                        [routeOptions?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(routeOptions?.query ?? routeOptions?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    options.form = optionsForm
const select = {
    search: Object.assign(search, search),
options: Object.assign(options, options),
}

export default select