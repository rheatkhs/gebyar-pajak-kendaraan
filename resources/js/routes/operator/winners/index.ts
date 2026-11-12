import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\OperatorController::bastGlobal
 * @see app/Http/Controllers/OperatorController.php:325
 * @route '/operator/winners-bast-global'
 */
export const bastGlobal = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: bastGlobal.url(options),
    method: 'get',
})

bastGlobal.definition = {
    methods: ["get","head"],
    url: '/operator/winners-bast-global',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\OperatorController::bastGlobal
 * @see app/Http/Controllers/OperatorController.php:325
 * @route '/operator/winners-bast-global'
 */
bastGlobal.url = (options?: RouteQueryOptions) => {
    return bastGlobal.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\OperatorController::bastGlobal
 * @see app/Http/Controllers/OperatorController.php:325
 * @route '/operator/winners-bast-global'
 */
bastGlobal.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: bastGlobal.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\OperatorController::bastGlobal
 * @see app/Http/Controllers/OperatorController.php:325
 * @route '/operator/winners-bast-global'
 */
bastGlobal.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: bastGlobal.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\OperatorController::bastGlobal
 * @see app/Http/Controllers/OperatorController.php:325
 * @route '/operator/winners-bast-global'
 */
    const bastGlobalForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: bastGlobal.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\OperatorController::bastGlobal
 * @see app/Http/Controllers/OperatorController.php:325
 * @route '/operator/winners-bast-global'
 */
        bastGlobalForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: bastGlobal.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\OperatorController::bastGlobal
 * @see app/Http/Controllers/OperatorController.php:325
 * @route '/operator/winners-bast-global'
 */
        bastGlobalForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: bastGlobal.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    bastGlobal.form = bastGlobalForm
const winners = {
    bastGlobal: Object.assign(bastGlobal, bastGlobal),
}

export default winners