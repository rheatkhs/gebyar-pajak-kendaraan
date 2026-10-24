import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../../../../../wayfinder'
/**
* @see \App\Laravilt\Admin\Resources\DrawLog\Pages\CreateDrawLog::create
 * @see app/Laravilt/Admin/Resources/DrawLog/Pages/CreateDrawLog.php:403
 * @route '/admin/draw-log/create'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/admin/draw-log/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Laravilt\Admin\Resources\DrawLog\Pages\CreateDrawLog::create
 * @see app/Laravilt/Admin/Resources/DrawLog/Pages/CreateDrawLog.php:403
 * @route '/admin/draw-log/create'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Laravilt\Admin\Resources\DrawLog\Pages\CreateDrawLog::create
 * @see app/Laravilt/Admin/Resources/DrawLog/Pages/CreateDrawLog.php:403
 * @route '/admin/draw-log/create'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})
/**
* @see \App\Laravilt\Admin\Resources\DrawLog\Pages\CreateDrawLog::create
 * @see app/Laravilt/Admin/Resources/DrawLog/Pages/CreateDrawLog.php:403
 * @route '/admin/draw-log/create'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})
const CreateDrawLog = { create }

export default CreateDrawLog