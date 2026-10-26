import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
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
* @see \Laravilt\Actions\Http\Controllers\ActionController::execute
 * @see vendor/laravilt/actions/src/Http/Controllers/ActionController.php:27
 * @route '/actions/execute'
 */
    const executeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: execute.url(options),
        method: 'post',
    })

            /**
* @see \Laravilt\Actions\Http\Controllers\ActionController::execute
 * @see vendor/laravilt/actions/src/Http/Controllers/ActionController.php:27
 * @route '/actions/execute'
 */
        executeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: execute.url(options),
            method: 'post',
        })
    
    execute.form = executeForm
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
* @see \Laravilt\Actions\Http\Controllers\ActionController::exportMethod
 * @see vendor/laravilt/actions/src/Http/Controllers/ActionController.php:386
 * @route '/actions/export'
 */
    const exportMethodForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: exportMethod.url(options),
        method: 'get',
    })

            /**
* @see \Laravilt\Actions\Http\Controllers\ActionController::exportMethod
 * @see vendor/laravilt/actions/src/Http/Controllers/ActionController.php:386
 * @route '/actions/export'
 */
        exportMethodForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: exportMethod.url(options),
            method: 'get',
        })
            /**
* @see \Laravilt\Actions\Http\Controllers\ActionController::exportMethod
 * @see vendor/laravilt/actions/src/Http/Controllers/ActionController.php:386
 * @route '/actions/export'
 */
        exportMethodForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: exportMethod.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    exportMethod.form = exportMethodForm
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

    /**
* @see \Laravilt\Actions\Http\Controllers\ActionController::importMethod
 * @see vendor/laravilt/actions/src/Http/Controllers/ActionController.php:420
 * @route '/actions/import'
 */
    const importMethodForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: importMethod.url(options),
        method: 'post',
    })

            /**
* @see \Laravilt\Actions\Http\Controllers\ActionController::importMethod
 * @see vendor/laravilt/actions/src/Http/Controllers/ActionController.php:420
 * @route '/actions/import'
 */
        importMethodForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: importMethod.url(options),
            method: 'post',
        })
    
    importMethod.form = importMethodForm
const actions = {
    execute: Object.assign(execute, execute),
export: Object.assign(exportMethod, exportMethod),
import: Object.assign(importMethod, importMethod),
}

export default actions