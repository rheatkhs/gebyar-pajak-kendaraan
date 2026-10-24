import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../../../../../wayfinder'
/**
* @see \App\Laravilt\Admin\Resources\Prize\Pages\CreatePrize::create
 * @see app/Laravilt/Admin/Resources/Prize/Pages/CreatePrize.php:403
 * @route '/admin/prize/create'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/admin/prize/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Laravilt\Admin\Resources\Prize\Pages\CreatePrize::create
 * @see app/Laravilt/Admin/Resources/Prize/Pages/CreatePrize.php:403
 * @route '/admin/prize/create'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Laravilt\Admin\Resources\Prize\Pages\CreatePrize::create
 * @see app/Laravilt/Admin/Resources/Prize/Pages/CreatePrize.php:403
 * @route '/admin/prize/create'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})
/**
* @see \App\Laravilt\Admin\Resources\Prize\Pages\CreatePrize::create
 * @see app/Laravilt/Admin/Resources/Prize/Pages/CreatePrize.php:403
 * @route '/admin/prize/create'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})
const CreatePrize = { create }

export default CreatePrize