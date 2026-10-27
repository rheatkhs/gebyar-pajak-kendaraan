import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
import list7365a2 from './list'
import view381131 from './view'
import column from './column'
/**
* @see \App\Laravilt\Admin\Resources\DrawLog\Pages\ListDrawLog::list
 * @see app/Laravilt/Admin/Resources/DrawLog/Pages/ListDrawLog.php:403
 * @route '/admin/draw-log'
 */
export const list = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: list.url(options),
    method: 'get',
})

list.definition = {
    methods: ["get","head"],
    url: '/admin/draw-log',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Laravilt\Admin\Resources\DrawLog\Pages\ListDrawLog::list
 * @see app/Laravilt/Admin/Resources/DrawLog/Pages/ListDrawLog.php:403
 * @route '/admin/draw-log'
 */
list.url = (options?: RouteQueryOptions) => {
    return list.definition.url + queryParams(options)
}

/**
* @see \App\Laravilt\Admin\Resources\DrawLog\Pages\ListDrawLog::list
 * @see app/Laravilt/Admin/Resources/DrawLog/Pages/ListDrawLog.php:403
 * @route '/admin/draw-log'
 */
list.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: list.url(options),
    method: 'get',
})
/**
* @see \App\Laravilt\Admin\Resources\DrawLog\Pages\ListDrawLog::list
 * @see app/Laravilt/Admin/Resources/DrawLog/Pages/ListDrawLog.php:403
 * @route '/admin/draw-log'
 */
list.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: list.url(options),
    method: 'head',
})

    /**
* @see \App\Laravilt\Admin\Resources\DrawLog\Pages\ListDrawLog::list
 * @see app/Laravilt/Admin/Resources/DrawLog/Pages/ListDrawLog.php:403
 * @route '/admin/draw-log'
 */
    const listForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: list.url(options),
        method: 'get',
    })

            /**
* @see \App\Laravilt\Admin\Resources\DrawLog\Pages\ListDrawLog::list
 * @see app/Laravilt/Admin/Resources/DrawLog/Pages/ListDrawLog.php:403
 * @route '/admin/draw-log'
 */
        listForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: list.url(options),
            method: 'get',
        })
            /**
* @see \App\Laravilt\Admin\Resources\DrawLog\Pages\ListDrawLog::list
 * @see app/Laravilt/Admin/Resources/DrawLog/Pages/ListDrawLog.php:403
 * @route '/admin/draw-log'
 */
        listForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: list.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    list.form = listForm
/**
* @see \App\Laravilt\Admin\Resources\DrawLog\Pages\ViewDrawLog::view
 * @see app/Laravilt/Admin/Resources/DrawLog/Pages/ViewDrawLog.php:80
 * @route '/admin/draw-log/{record}'
 */
export const view = (args: { record: string | number } | [record: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: view.url(args, options),
    method: 'get',
})

view.definition = {
    methods: ["get","head"],
    url: '/admin/draw-log/{record}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Laravilt\Admin\Resources\DrawLog\Pages\ViewDrawLog::view
 * @see app/Laravilt/Admin/Resources/DrawLog/Pages/ViewDrawLog.php:80
 * @route '/admin/draw-log/{record}'
 */
view.url = (args: { record: string | number } | [record: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return view.definition.url
            .replace('{record}', parsedArgs.record.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Laravilt\Admin\Resources\DrawLog\Pages\ViewDrawLog::view
 * @see app/Laravilt/Admin/Resources/DrawLog/Pages/ViewDrawLog.php:80
 * @route '/admin/draw-log/{record}'
 */
view.get = (args: { record: string | number } | [record: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: view.url(args, options),
    method: 'get',
})
/**
* @see \App\Laravilt\Admin\Resources\DrawLog\Pages\ViewDrawLog::view
 * @see app/Laravilt/Admin/Resources/DrawLog/Pages/ViewDrawLog.php:80
 * @route '/admin/draw-log/{record}'
 */
view.head = (args: { record: string | number } | [record: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: view.url(args, options),
    method: 'head',
})

    /**
* @see \App\Laravilt\Admin\Resources\DrawLog\Pages\ViewDrawLog::view
 * @see app/Laravilt/Admin/Resources/DrawLog/Pages/ViewDrawLog.php:80
 * @route '/admin/draw-log/{record}'
 */
    const viewForm = (args: { record: string | number } | [record: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: view.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Laravilt\Admin\Resources\DrawLog\Pages\ViewDrawLog::view
 * @see app/Laravilt/Admin/Resources/DrawLog/Pages/ViewDrawLog.php:80
 * @route '/admin/draw-log/{record}'
 */
        viewForm.get = (args: { record: string | number } | [record: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: view.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Laravilt\Admin\Resources\DrawLog\Pages\ViewDrawLog::view
 * @see app/Laravilt/Admin/Resources/DrawLog/Pages/ViewDrawLog.php:80
 * @route '/admin/draw-log/{record}'
 */
        viewForm.head = (args: { record: string | number } | [record: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: view.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    view.form = viewForm
/**
 * @see vendor/laravilt/panel/src/PanelServiceProvider.php:734
 * @route '/admin/draw-log/reorder'
 */
export const reorder = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: reorder.url(options),
    method: 'post',
})

reorder.definition = {
    methods: ["post"],
    url: '/admin/draw-log/reorder',
} satisfies RouteDefinition<["post"]>

/**
 * @see vendor/laravilt/panel/src/PanelServiceProvider.php:734
 * @route '/admin/draw-log/reorder'
 */
reorder.url = (options?: RouteQueryOptions) => {
    return reorder.definition.url + queryParams(options)
}

/**
 * @see vendor/laravilt/panel/src/PanelServiceProvider.php:734
 * @route '/admin/draw-log/reorder'
 */
reorder.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: reorder.url(options),
    method: 'post',
})

    /**
 * @see vendor/laravilt/panel/src/PanelServiceProvider.php:734
 * @route '/admin/draw-log/reorder'
 */
    const reorderForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: reorder.url(options),
        method: 'post',
    })

            /**
 * @see vendor/laravilt/panel/src/PanelServiceProvider.php:734
 * @route '/admin/draw-log/reorder'
 */
        reorderForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: reorder.url(options),
            method: 'post',
        })
    
    reorder.form = reorderForm
const drawLog = {
    list: Object.assign(list, list7365a2),
view: Object.assign(view, view381131),
column: Object.assign(column, column),
reorder: Object.assign(reorder, reorder),
}

export default drawLog