import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../../../wayfinder'
/**
* @see \App\Laravilt\Admin\Resources\Winner\Pages\EditWinner::create
 * @see app/Laravilt/Admin/Resources/Winner/Pages/EditWinner.php:86
 * @route '/admin/winner/{record}/edit'
 */
export const create = (args: { record: string | number } | [record: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(args, options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/admin/winner/{record}/edit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Laravilt\Admin\Resources\Winner\Pages\EditWinner::create
 * @see app/Laravilt/Admin/Resources/Winner/Pages/EditWinner.php:86
 * @route '/admin/winner/{record}/edit'
 */
create.url = (args: { record: string | number } | [record: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { record: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    record: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        record: args.record,
                }

    return create.definition.url
            .replace('{record}', parsedArgs.record.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Laravilt\Admin\Resources\Winner\Pages\EditWinner::create
 * @see app/Laravilt/Admin/Resources/Winner/Pages/EditWinner.php:86
 * @route '/admin/winner/{record}/edit'
 */
create.get = (args: { record: string | number } | [record: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(args, options),
    method: 'get',
})
/**
* @see \App\Laravilt\Admin\Resources\Winner\Pages\EditWinner::create
 * @see app/Laravilt/Admin/Resources/Winner/Pages/EditWinner.php:86
 * @route '/admin/winner/{record}/edit'
 */
create.head = (args: { record: string | number } | [record: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(args, options),
    method: 'head',
})

    /**
* @see \App\Laravilt\Admin\Resources\Winner\Pages\EditWinner::create
 * @see app/Laravilt/Admin/Resources/Winner/Pages/EditWinner.php:86
 * @route '/admin/winner/{record}/edit'
 */
    const createForm = (args: { record: string | number } | [record: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: create.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Laravilt\Admin\Resources\Winner\Pages\EditWinner::create
 * @see app/Laravilt/Admin/Resources/Winner/Pages/EditWinner.php:86
 * @route '/admin/winner/{record}/edit'
 */
        createForm.get = (args: { record: string | number } | [record: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Laravilt\Admin\Resources\Winner\Pages\EditWinner::create
 * @see app/Laravilt/Admin/Resources/Winner/Pages/EditWinner.php:86
 * @route '/admin/winner/{record}/edit'
 */
        createForm.head = (args: { record: string | number } | [record: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    create.form = createForm
const EditWinner = { create }

export default EditWinner