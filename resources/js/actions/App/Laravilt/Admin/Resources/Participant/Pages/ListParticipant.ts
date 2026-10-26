import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../../../../wayfinder'
/**
* @see \App\Laravilt\Admin\Resources\Participant\Pages\ListParticipant::create
 * @see app/Laravilt/Admin/Resources/Participant/Pages/ListParticipant.php:403
 * @route '/admin/participant'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/admin/participant',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Laravilt\Admin\Resources\Participant\Pages\ListParticipant::create
 * @see app/Laravilt/Admin/Resources/Participant/Pages/ListParticipant.php:403
 * @route '/admin/participant'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Laravilt\Admin\Resources\Participant\Pages\ListParticipant::create
 * @see app/Laravilt/Admin/Resources/Participant/Pages/ListParticipant.php:403
 * @route '/admin/participant'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})
/**
* @see \App\Laravilt\Admin\Resources\Participant\Pages\ListParticipant::create
 * @see app/Laravilt/Admin/Resources/Participant/Pages/ListParticipant.php:403
 * @route '/admin/participant'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

    /**
* @see \App\Laravilt\Admin\Resources\Participant\Pages\ListParticipant::create
 * @see app/Laravilt/Admin/Resources/Participant/Pages/ListParticipant.php:403
 * @route '/admin/participant'
 */
    const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: create.url(options),
        method: 'get',
    })

            /**
* @see \App\Laravilt\Admin\Resources\Participant\Pages\ListParticipant::create
 * @see app/Laravilt/Admin/Resources/Participant/Pages/ListParticipant.php:403
 * @route '/admin/participant'
 */
        createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url(options),
            method: 'get',
        })
            /**
* @see \App\Laravilt\Admin\Resources\Participant\Pages\ListParticipant::create
 * @see app/Laravilt/Admin/Resources/Participant/Pages/ListParticipant.php:403
 * @route '/admin/participant'
 */
        createForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    create.form = createForm
const ListParticipant = { create }

export default ListParticipant