import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \Laravilt\Tables\Http\Controllers\UpdateColumnStateController::__invoke
 * @see vendor/laravilt/tables/src/Http/Controllers/UpdateColumnStateController.php:23
 * @route '/admin/_tables/{resource}/{record}/column'
 */
const UpdateColumnStateController = (args: { resource: string | number, record: string | number } | [resource: string | number, record: string | number ], options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: UpdateColumnStateController.url(args, options),
    method: 'patch',
})

UpdateColumnStateController.definition = {
    methods: ["patch"],
    url: '/admin/_tables/{resource}/{record}/column',
} satisfies RouteDefinition<["patch"]>

/**
* @see \Laravilt\Tables\Http\Controllers\UpdateColumnStateController::__invoke
 * @see vendor/laravilt/tables/src/Http/Controllers/UpdateColumnStateController.php:23
 * @route '/admin/_tables/{resource}/{record}/column'
 */
UpdateColumnStateController.url = (args: { resource: string | number, record: string | number } | [resource: string | number, record: string | number ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
                    resource: args[0],
                    record: args[1],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        resource: args.resource,
                                record: args.record,
                }

    return UpdateColumnStateController.definition.url
            .replace('{resource}', parsedArgs.resource.toString())
            .replace('{record}', parsedArgs.record.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Laravilt\Tables\Http\Controllers\UpdateColumnStateController::__invoke
 * @see vendor/laravilt/tables/src/Http/Controllers/UpdateColumnStateController.php:23
 * @route '/admin/_tables/{resource}/{record}/column'
 */
UpdateColumnStateController.patch = (args: { resource: string | number, record: string | number } | [resource: string | number, record: string | number ], options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: UpdateColumnStateController.url(args, options),
    method: 'patch',
})

    /**
* @see \Laravilt\Tables\Http\Controllers\UpdateColumnStateController::__invoke
 * @see vendor/laravilt/tables/src/Http/Controllers/UpdateColumnStateController.php:23
 * @route '/admin/_tables/{resource}/{record}/column'
 */
    const UpdateColumnStateControllerForm = (args: { resource: string | number, record: string | number } | [resource: string | number, record: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: UpdateColumnStateController.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \Laravilt\Tables\Http\Controllers\UpdateColumnStateController::__invoke
 * @see vendor/laravilt/tables/src/Http/Controllers/UpdateColumnStateController.php:23
 * @route '/admin/_tables/{resource}/{record}/column'
 */
        UpdateColumnStateControllerForm.patch = (args: { resource: string | number, record: string | number } | [resource: string | number, record: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: UpdateColumnStateController.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PATCH',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    UpdateColumnStateController.form = UpdateColumnStateControllerForm
export default UpdateColumnStateController