import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../../../../wayfinder'
/**
* @see \App\Laravilt\Admin\Resources\DrawLog\Pages\ListDrawLog::create
 * @see app/Laravilt/Admin/Resources/DrawLog/Pages/ListDrawLog.php:403
 * @route '/admin/draw-log'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/admin/draw-log',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Laravilt\Admin\Resources\DrawLog\Pages\ListDrawLog::create
 * @see app/Laravilt/Admin/Resources/DrawLog/Pages/ListDrawLog.php:403
 * @route '/admin/draw-log'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Laravilt\Admin\Resources\DrawLog\Pages\ListDrawLog::create
 * @see app/Laravilt/Admin/Resources/DrawLog/Pages/ListDrawLog.php:403
 * @route '/admin/draw-log'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})
/**
* @see \App\Laravilt\Admin\Resources\DrawLog\Pages\ListDrawLog::create
 * @see app/Laravilt/Admin/Resources/DrawLog/Pages/ListDrawLog.php:403
 * @route '/admin/draw-log'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

    /**
* @see \App\Laravilt\Admin\Resources\DrawLog\Pages\ListDrawLog::create
 * @see app/Laravilt/Admin/Resources/DrawLog/Pages/ListDrawLog.php:403
 * @route '/admin/draw-log'
 */
    const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: create.url(options),
        method: 'get',
    })

            /**
* @see \App\Laravilt\Admin\Resources\DrawLog\Pages\ListDrawLog::create
 * @see app/Laravilt/Admin/Resources/DrawLog/Pages/ListDrawLog.php:403
 * @route '/admin/draw-log'
 */
        createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url(options),
            method: 'get',
        })
            /**
* @see \App\Laravilt\Admin\Resources\DrawLog\Pages\ListDrawLog::create
 * @see app/Laravilt/Admin/Resources/DrawLog/Pages/ListDrawLog.php:403
 * @route '/admin/draw-log'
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
const ListDrawLog = { create }

export default ListDrawLog