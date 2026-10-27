import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../../../../wayfinder'
/**
* @see \App\Laravilt\Admin\Resources\ActivityLog\Pages\ListActivityLog::create
 * @see app/Laravilt/Admin/Resources/ActivityLog/Pages/ListActivityLog.php:403
 * @route '/admin/activity-log'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/admin/activity-log',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Laravilt\Admin\Resources\ActivityLog\Pages\ListActivityLog::create
 * @see app/Laravilt/Admin/Resources/ActivityLog/Pages/ListActivityLog.php:403
 * @route '/admin/activity-log'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Laravilt\Admin\Resources\ActivityLog\Pages\ListActivityLog::create
 * @see app/Laravilt/Admin/Resources/ActivityLog/Pages/ListActivityLog.php:403
 * @route '/admin/activity-log'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})
/**
* @see \App\Laravilt\Admin\Resources\ActivityLog\Pages\ListActivityLog::create
 * @see app/Laravilt/Admin/Resources/ActivityLog/Pages/ListActivityLog.php:403
 * @route '/admin/activity-log'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

    /**
* @see \App\Laravilt\Admin\Resources\ActivityLog\Pages\ListActivityLog::create
 * @see app/Laravilt/Admin/Resources/ActivityLog/Pages/ListActivityLog.php:403
 * @route '/admin/activity-log'
 */
    const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: create.url(options),
        method: 'get',
    })

            /**
* @see \App\Laravilt\Admin\Resources\ActivityLog\Pages\ListActivityLog::create
 * @see app/Laravilt/Admin/Resources/ActivityLog/Pages/ListActivityLog.php:403
 * @route '/admin/activity-log'
 */
        createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url(options),
            method: 'get',
        })
            /**
* @see \App\Laravilt\Admin\Resources\ActivityLog\Pages\ListActivityLog::create
 * @see app/Laravilt/Admin/Resources/ActivityLog/Pages/ListActivityLog.php:403
 * @route '/admin/activity-log'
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
const ListActivityLog = { create }

export default ListActivityLog