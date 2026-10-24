import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../../../../../wayfinder'
/**
* @see \App\Laravilt\Admin\Resources\Prize\Pages\ListPrize::create
 * @see app/Laravilt/Admin/Resources/Prize/Pages/ListPrize.php:403
 * @route '/admin/prize'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/admin/prize',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Laravilt\Admin\Resources\Prize\Pages\ListPrize::create
 * @see app/Laravilt/Admin/Resources/Prize/Pages/ListPrize.php:403
 * @route '/admin/prize'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Laravilt\Admin\Resources\Prize\Pages\ListPrize::create
 * @see app/Laravilt/Admin/Resources/Prize/Pages/ListPrize.php:403
 * @route '/admin/prize'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})
/**
* @see \App\Laravilt\Admin\Resources\Prize\Pages\ListPrize::create
 * @see app/Laravilt/Admin/Resources/Prize/Pages/ListPrize.php:403
 * @route '/admin/prize'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})
const ListPrize = { create }

export default ListPrize