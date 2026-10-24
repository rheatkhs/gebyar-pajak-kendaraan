import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../../../wayfinder'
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
* @see \Laravilt\Panel\Http\Controllers\SelectOptionsController::getOptions
 * @see vendor/laravilt/panel/src/Http/Controllers/SelectOptionsController.php:279
 * @route '/admin/_select/options'
 */
export const getOptions = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: getOptions.url(options),
    method: 'get',
})

getOptions.definition = {
    methods: ["get","head"],
    url: '/admin/_select/options',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Laravilt\Panel\Http\Controllers\SelectOptionsController::getOptions
 * @see vendor/laravilt/panel/src/Http/Controllers/SelectOptionsController.php:279
 * @route '/admin/_select/options'
 */
getOptions.url = (options?: RouteQueryOptions) => {
    return getOptions.definition.url + queryParams(options)
}

/**
* @see \Laravilt\Panel\Http\Controllers\SelectOptionsController::getOptions
 * @see vendor/laravilt/panel/src/Http/Controllers/SelectOptionsController.php:279
 * @route '/admin/_select/options'
 */
getOptions.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: getOptions.url(options),
    method: 'get',
})
/**
* @see \Laravilt\Panel\Http\Controllers\SelectOptionsController::getOptions
 * @see vendor/laravilt/panel/src/Http/Controllers/SelectOptionsController.php:279
 * @route '/admin/_select/options'
 */
getOptions.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: getOptions.url(options),
    method: 'head',
})
const SelectOptionsController = { search, getOptions }

export default SelectOptionsController