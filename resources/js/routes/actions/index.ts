import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../wayfinder'
/**
* @see \Laravilt\Actions\Http\Controllers\ActionController::execute
 * @see vendor/laravilt/actions/src/Http/Controllers/ActionController.php:27
 * @route '/actions/execute'
 */
export const execute = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: execute.url(options),
    method: 'post',
})

execute.definition = {
    methods: ["post"],
    url: '/actions/execute',
} satisfies RouteDefinition<["post"]>

/**
* @see \Laravilt\Actions\Http\Controllers\ActionController::execute
 * @see vendor/laravilt/actions/src/Http/Controllers/ActionController.php:27
 * @route '/actions/execute'
 */
execute.url = (options?: RouteQueryOptions) => {
    return execute.definition.url + queryParams(options)
}

/**
* @see \Laravilt\Actions\Http\Controllers\ActionController::execute
 * @see vendor/laravilt/actions/src/Http/Controllers/ActionController.php:27
 * @route '/actions/execute'
 */
execute.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: execute.url(options),
    method: 'post',
})

/**
* @see \Laravilt\Actions\Http\Controllers\ActionController::exportMethod
 * @see vendor/laravilt/actions/src/Http/Controllers/ActionController.php:386
 * @route '/actions/export'
 */
export const exportMethod = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: exportMethod.url(options),
    method: 'get',
})

exportMethod.definition = {
    methods: ["get","head"],
    url: '/actions/export',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Laravilt\Actions\Http\Controllers\ActionController::exportMethod
 * @see vendor/laravilt/actions/src/Http/Controllers/ActionController.php:386
 * @route '/actions/export'
 */
exportMethod.url = (options?: RouteQueryOptions) => {
    return exportMethod.definition.url + queryParams(options)
}

/**
* @see \Laravilt\Actions\Http\Controllers\ActionController::exportMethod
 * @see vendor/laravilt/actions/src/Http/Controllers/ActionController.php:386
 * @route '/actions/export'
 */
exportMethod.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: exportMethod.url(options),
    method: 'get',
})
/**
* @see \Laravilt\Actions\Http\Controllers\ActionController::exportMethod
 * @see vendor/laravilt/actions/src/Http/Controllers/ActionController.php:386
 * @route '/actions/export'
 */
exportMethod.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: exportMethod.url(options),
    method: 'head',
})

/**
* @see \Laravilt\Actions\Http\Controllers\ActionController::importMethod
 * @see vendor/laravilt/actions/src/Http/Controllers/ActionController.php:420
 * @route '/actions/import'
 */
export const importMethod = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: importMethod.url(options),
    method: 'post',
})

importMethod.definition = {
    methods: ["post"],
    url: '/actions/import',
} satisfies RouteDefinition<["post"]>

/**
* @see \Laravilt\Actions\Http\Controllers\ActionController::importMethod
 * @see vendor/laravilt/actions/src/Http/Controllers/ActionController.php:420
 * @route '/actions/import'
 */
importMethod.url = (options?: RouteQueryOptions) => {
    return importMethod.definition.url + queryParams(options)
}

/**
* @see \Laravilt\Actions\Http\Controllers\ActionController::importMethod
 * @see vendor/laravilt/actions/src/Http/Controllers/ActionController.php:420
 * @route '/actions/import'
 */
importMethod.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: importMethod.url(options),
    method: 'post',
})
const actions = {
    execute: Object.assign(execute, execute),
export: Object.assign(exportMethod, exportMethod),
import: Object.assign(importMethod, importMethod),
}

export default actions