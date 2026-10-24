import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../../../../../../wayfinder'
/**
* @see \App\Laravilt\Admin\Resources\Participant\Pages\EditParticipant::create
 * @see app/Laravilt/Admin/Resources/Participant/Pages/EditParticipant.php:86
 * @route '/admin/participant/{record}/edit'
 */
export const create = (args: { record: string | number } | [record: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(args, options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/admin/participant/{record}/edit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Laravilt\Admin\Resources\Participant\Pages\EditParticipant::create
 * @see app/Laravilt/Admin/Resources/Participant/Pages/EditParticipant.php:86
 * @route '/admin/participant/{record}/edit'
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
* @see \App\Laravilt\Admin\Resources\Participant\Pages\EditParticipant::create
 * @see app/Laravilt/Admin/Resources/Participant/Pages/EditParticipant.php:86
 * @route '/admin/participant/{record}/edit'
 */
create.get = (args: { record: string | number } | [record: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(args, options),
    method: 'get',
})
/**
* @see \App\Laravilt\Admin\Resources\Participant\Pages\EditParticipant::create
 * @see app/Laravilt/Admin/Resources/Participant/Pages/EditParticipant.php:86
 * @route '/admin/participant/{record}/edit'
 */
create.head = (args: { record: string | number } | [record: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(args, options),
    method: 'head',
})
const EditParticipant = { create }

export default EditParticipant