import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../../../wayfinder'
/**
* @see \App\Laravilt\Admin\Pages\Dashboard::create
 * @see app/Laravilt/Admin/Pages/Dashboard.php:403
 * @route '/admin'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/admin',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Laravilt\Admin\Pages\Dashboard::create
 * @see app/Laravilt/Admin/Pages/Dashboard.php:403
 * @route '/admin'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Laravilt\Admin\Pages\Dashboard::create
 * @see app/Laravilt/Admin/Pages/Dashboard.php:403
 * @route '/admin'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})
/**
* @see \App\Laravilt\Admin\Pages\Dashboard::create
 * @see app/Laravilt/Admin/Pages/Dashboard.php:403
 * @route '/admin'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})
const Dashboard = { create }

export default Dashboard