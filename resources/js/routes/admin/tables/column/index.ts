import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \Laravilt\Tables\Http\Controllers\UpdateColumnStateController::__invoke
 * @see vendor/laravilt/tables/src/Http/Controllers/UpdateColumnStateController.php:23
 * @route '/admin/_tables/{resource}/{record}/column'
 */
export const update = (args: { resource: string | number, record: string | number } | [resource: string | number, record: string | number ], options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

update.definition = {
    methods: ["patch"],
    url: '/admin/_tables/{resource}/{record}/column',
} satisfies RouteDefinition<["patch"]>

/**
* @see \Laravilt\Tables\Http\Controllers\UpdateColumnStateController::__invoke
 * @see vendor/laravilt/tables/src/Http/Controllers/UpdateColumnStateController.php:23
 * @route '/admin/_tables/{resource}/{record}/column'
 */
update.url = (args: { resource: string | number, record: string | number } | [resource: string | number, record: string | number ], options?: RouteQueryOptions) => {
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

    return update.definition.url
            .replace('{resource}', parsedArgs.resource.toString())
            .replace('{record}', parsedArgs.record.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Laravilt\Tables\Http\Controllers\UpdateColumnStateController::__invoke
 * @see vendor/laravilt/tables/src/Http/Controllers/UpdateColumnStateController.php:23
 * @route '/admin/_tables/{resource}/{record}/column'
 */
update.patch = (args: { resource: string | number, record: string | number } | [resource: string | number, record: string | number ], options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})
const column = {
    update: Object.assign(update, update),
}

export default column