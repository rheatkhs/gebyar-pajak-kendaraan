import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../../../../wayfinder'
/**
* @see \App\Laravilt\Admin\Resources\Winner\Pages\ListWinner::create
 * @see app/Laravilt/Admin/Resources/Winner/Pages/ListWinner.php:403
 * @route '/admin/winner'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/admin/winner',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Laravilt\Admin\Resources\Winner\Pages\ListWinner::create
 * @see app/Laravilt/Admin/Resources/Winner/Pages/ListWinner.php:403
 * @route '/admin/winner'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Laravilt\Admin\Resources\Winner\Pages\ListWinner::create
 * @see app/Laravilt/Admin/Resources/Winner/Pages/ListWinner.php:403
 * @route '/admin/winner'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})
/**
* @see \App\Laravilt\Admin\Resources\Winner\Pages\ListWinner::create
 * @see app/Laravilt/Admin/Resources/Winner/Pages/ListWinner.php:403
 * @route '/admin/winner'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

    /**
* @see \App\Laravilt\Admin\Resources\Winner\Pages\ListWinner::create
 * @see app/Laravilt/Admin/Resources/Winner/Pages/ListWinner.php:403
 * @route '/admin/winner'
 */
    const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: create.url(options),
        method: 'get',
    })

            /**
* @see \App\Laravilt\Admin\Resources\Winner\Pages\ListWinner::create
 * @see app/Laravilt/Admin/Resources/Winner/Pages/ListWinner.php:403
 * @route '/admin/winner'
 */
        createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url(options),
            method: 'get',
        })
            /**
* @see \App\Laravilt\Admin\Resources\Winner\Pages\ListWinner::create
 * @see app/Laravilt/Admin/Resources/Winner/Pages/ListWinner.php:403
 * @route '/admin/winner'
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
const ListWinner = { create }

export default ListWinner