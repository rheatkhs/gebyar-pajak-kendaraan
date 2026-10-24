import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../../../wayfinder'
import list7365a2 from './list'
import create4f58d6 from './create'
import edit055014 from './edit'
import view381131 from './view'
import column from './column'
/**
* @see \App\Laravilt\Admin\Resources\Participant\Pages\ListParticipant::list
 * @see app/Laravilt/Admin/Resources/Participant/Pages/ListParticipant.php:403
 * @route '/admin/participant'
 */
export const list = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: list.url(options),
    method: 'get',
})

list.definition = {
    methods: ["get","head"],
    url: '/admin/participant',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Laravilt\Admin\Resources\Participant\Pages\ListParticipant::list
 * @see app/Laravilt/Admin/Resources/Participant/Pages/ListParticipant.php:403
 * @route '/admin/participant'
 */
list.url = (options?: RouteQueryOptions) => {
    return list.definition.url + queryParams(options)
}

/**
* @see \App\Laravilt\Admin\Resources\Participant\Pages\ListParticipant::list
 * @see app/Laravilt/Admin/Resources/Participant/Pages/ListParticipant.php:403
 * @route '/admin/participant'
 */
list.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: list.url(options),
    method: 'get',
})
/**
* @see \App\Laravilt\Admin\Resources\Participant\Pages\ListParticipant::list
 * @see app/Laravilt/Admin/Resources/Participant/Pages/ListParticipant.php:403
 * @route '/admin/participant'
 */
list.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: list.url(options),
    method: 'head',
})

/**
* @see \App\Laravilt\Admin\Resources\Participant\Pages\CreateParticipant::create
 * @see app/Laravilt/Admin/Resources/Participant/Pages/CreateParticipant.php:403
 * @route '/admin/participant/create'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/admin/participant/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Laravilt\Admin\Resources\Participant\Pages\CreateParticipant::create
 * @see app/Laravilt/Admin/Resources/Participant/Pages/CreateParticipant.php:403
 * @route '/admin/participant/create'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Laravilt\Admin\Resources\Participant\Pages\CreateParticipant::create
 * @see app/Laravilt/Admin/Resources/Participant/Pages/CreateParticipant.php:403
 * @route '/admin/participant/create'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})
/**
* @see \App\Laravilt\Admin\Resources\Participant\Pages\CreateParticipant::create
 * @see app/Laravilt/Admin/Resources/Participant/Pages/CreateParticipant.php:403
 * @route '/admin/participant/create'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

/**
* @see \App\Laravilt\Admin\Resources\Participant\Pages\EditParticipant::edit
 * @see app/Laravilt/Admin/Resources/Participant/Pages/EditParticipant.php:86
 * @route '/admin/participant/{record}/edit'
 */
export const edit = (args: { record: string | number } | [record: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/admin/participant/{record}/edit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Laravilt\Admin\Resources\Participant\Pages\EditParticipant::edit
 * @see app/Laravilt/Admin/Resources/Participant/Pages/EditParticipant.php:86
 * @route '/admin/participant/{record}/edit'
 */
edit.url = (args: { record: string | number } | [record: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return edit.definition.url
            .replace('{record}', parsedArgs.record.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Laravilt\Admin\Resources\Participant\Pages\EditParticipant::edit
 * @see app/Laravilt/Admin/Resources/Participant/Pages/EditParticipant.php:86
 * @route '/admin/participant/{record}/edit'
 */
edit.get = (args: { record: string | number } | [record: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})
/**
* @see \App\Laravilt\Admin\Resources\Participant\Pages\EditParticipant::edit
 * @see app/Laravilt/Admin/Resources/Participant/Pages/EditParticipant.php:86
 * @route '/admin/participant/{record}/edit'
 */
edit.head = (args: { record: string | number } | [record: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})

/**
* @see \App\Laravilt\Admin\Resources\Participant\Pages\ViewParticipant::view
 * @see app/Laravilt/Admin/Resources/Participant/Pages/ViewParticipant.php:80
 * @route '/admin/participant/{record}'
 */
export const view = (args: { record: string | number } | [record: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: view.url(args, options),
    method: 'get',
})

view.definition = {
    methods: ["get","head"],
    url: '/admin/participant/{record}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Laravilt\Admin\Resources\Participant\Pages\ViewParticipant::view
 * @see app/Laravilt/Admin/Resources/Participant/Pages/ViewParticipant.php:80
 * @route '/admin/participant/{record}'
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
* @see \App\Laravilt\Admin\Resources\Participant\Pages\ViewParticipant::view
 * @see app/Laravilt/Admin/Resources/Participant/Pages/ViewParticipant.php:80
 * @route '/admin/participant/{record}'
 */
view.get = (args: { record: string | number } | [record: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: view.url(args, options),
    method: 'get',
})
/**
* @see \App\Laravilt\Admin\Resources\Participant\Pages\ViewParticipant::view
 * @see app/Laravilt/Admin/Resources/Participant/Pages/ViewParticipant.php:80
 * @route '/admin/participant/{record}'
 */
view.head = (args: { record: string | number } | [record: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: view.url(args, options),
    method: 'head',
})

/**
 * @see vendor/laravilt/panel/src/PanelServiceProvider.php:734
 * @route '/admin/participant/reorder'
 */
export const reorder = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: reorder.url(options),
    method: 'post',
})

reorder.definition = {
    methods: ["post"],
    url: '/admin/participant/reorder',
} satisfies RouteDefinition<["post"]>

/**
 * @see vendor/laravilt/panel/src/PanelServiceProvider.php:734
 * @route '/admin/participant/reorder'
 */
reorder.url = (options?: RouteQueryOptions) => {
    return reorder.definition.url + queryParams(options)
}

/**
 * @see vendor/laravilt/panel/src/PanelServiceProvider.php:734
 * @route '/admin/participant/reorder'
 */
reorder.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: reorder.url(options),
    method: 'post',
})
const participant = {
    list: Object.assign(list, list7365a2),
create: Object.assign(create, create4f58d6),
edit: Object.assign(edit, edit055014),
view: Object.assign(view, view381131),
column: Object.assign(column, column),
reorder: Object.assign(reorder, reorder),
}

export default participant