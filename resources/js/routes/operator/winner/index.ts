import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\OperatorController::bast
* @see app/Http/Controllers/OperatorController.php:307
* @route '/operator/winners/{winner}/bast'
*/
export const bast = (args: { winner: string | number | { id: string | number } } | [winner: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: bast.url(args, options),
    method: 'get',
})

bast.definition = {
    methods: ["get","head"],
    url: '/operator/winners/{winner}/bast',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\OperatorController::bast
* @see app/Http/Controllers/OperatorController.php:307
* @route '/operator/winners/{winner}/bast'
*/
bast.url = (args: { winner: string | number | { id: string | number } } | [winner: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { winner: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { winner: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            winner: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        winner: typeof args.winner === 'object'
        ? args.winner.id
        : args.winner,
    }

    return bast.definition.url
            .replace('{winner}', parsedArgs.winner.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\OperatorController::bast
* @see app/Http/Controllers/OperatorController.php:307
* @route '/operator/winners/{winner}/bast'
*/
bast.get = (args: { winner: string | number | { id: string | number } } | [winner: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: bast.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\OperatorController::bast
* @see app/Http/Controllers/OperatorController.php:307
* @route '/operator/winners/{winner}/bast'
*/
bast.head = (args: { winner: string | number | { id: string | number } } | [winner: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: bast.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\OperatorController::bast
* @see app/Http/Controllers/OperatorController.php:307
* @route '/operator/winners/{winner}/bast'
*/
const bastForm = (args: { winner: string | number | { id: string | number } } | [winner: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: bast.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\OperatorController::bast
* @see app/Http/Controllers/OperatorController.php:307
* @route '/operator/winners/{winner}/bast'
*/
bastForm.get = (args: { winner: string | number | { id: string | number } } | [winner: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: bast.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\OperatorController::bast
* @see app/Http/Controllers/OperatorController.php:307
* @route '/operator/winners/{winner}/bast'
*/
bastForm.head = (args: { winner: string | number | { id: string | number } } | [winner: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: bast.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

bast.form = bastForm

const winner = {
    bast: Object.assign(bast, bast),
}

export default winner