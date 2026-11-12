import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\OperatorController::update
 * @see app/Http/Controllers/OperatorController.php:245
 * @route '/operator/prizes/{prize}'
 */
export const update = (args: { prize: number | { id: number } } | [prize: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

update.definition = {
    methods: ["patch"],
    url: '/operator/prizes/{prize}',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\OperatorController::update
 * @see app/Http/Controllers/OperatorController.php:245
 * @route '/operator/prizes/{prize}'
 */
update.url = (args: { prize: number | { id: number } } | [prize: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { prize: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { prize: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    prize: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        prize: typeof args.prize === 'object'
                ? args.prize.id
                : args.prize,
                }

    return update.definition.url
            .replace('{prize}', parsedArgs.prize.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\OperatorController::update
 * @see app/Http/Controllers/OperatorController.php:245
 * @route '/operator/prizes/{prize}'
 */
update.patch = (args: { prize: number | { id: number } } | [prize: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\OperatorController::update
 * @see app/Http/Controllers/OperatorController.php:245
 * @route '/operator/prizes/{prize}'
 */
    const updateForm = (args: { prize: number | { id: number } } | [prize: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\OperatorController::update
 * @see app/Http/Controllers/OperatorController.php:245
 * @route '/operator/prizes/{prize}'
 */
        updateForm.patch = (args: { prize: number | { id: number } } | [prize: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PATCH',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    update.form = updateForm
const prize = {
    update: Object.assign(update, update),
}

export default prize