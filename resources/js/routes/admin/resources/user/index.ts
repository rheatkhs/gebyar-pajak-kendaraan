import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
import list7365a2 from './list'
import create4f58d6 from './create'
import edit055014 from './edit'
import view381131 from './view'
import column from './column'
/**
* @see \App\Laravilt\Admin\Resources\User\Pages\ListUser::list
 * @see app/Laravilt/Admin/Resources/User/Pages/ListUser.php:403
 * @route '/admin/user'
 */
export const list = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: list.url(options),
    method: 'get',
})

list.definition = {
    methods: ["get","head"],
    url: '/admin/user',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Laravilt\Admin\Resources\User\Pages\ListUser::list
 * @see app/Laravilt/Admin/Resources/User/Pages/ListUser.php:403
 * @route '/admin/user'
 */
list.url = (options?: RouteQueryOptions) => {
    return list.definition.url + queryParams(options)
}

/**
* @see \App\Laravilt\Admin\Resources\User\Pages\ListUser::list
 * @see app/Laravilt/Admin/Resources/User/Pages/ListUser.php:403
 * @route '/admin/user'
 */
list.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: list.url(options),
    method: 'get',
})
/**
* @see \App\Laravilt\Admin\Resources\User\Pages\ListUser::list
 * @see app/Laravilt/Admin/Resources/User/Pages/ListUser.php:403
 * @route '/admin/user'
 */
list.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: list.url(options),
    method: 'head',
})

    /**
* @see \App\Laravilt\Admin\Resources\User\Pages\ListUser::list
 * @see app/Laravilt/Admin/Resources/User/Pages/ListUser.php:403
 * @route '/admin/user'
 */
    const listForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: list.url(options),
        method: 'get',
    })

            /**
* @see \App\Laravilt\Admin\Resources\User\Pages\ListUser::list
 * @see app/Laravilt/Admin/Resources/User/Pages/ListUser.php:403
 * @route '/admin/user'
 */
        listForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: list.url(options),
            method: 'get',
        })
            /**
* @see \App\Laravilt\Admin\Resources\User\Pages\ListUser::list
 * @see app/Laravilt/Admin/Resources/User/Pages/ListUser.php:403
 * @route '/admin/user'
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
* @see \App\Laravilt\Admin\Resources\User\Pages\CreateUser::create
 * @see app/Laravilt/Admin/Resources/User/Pages/CreateUser.php:403
 * @route '/admin/user/create'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/admin/user/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Laravilt\Admin\Resources\User\Pages\CreateUser::create
 * @see app/Laravilt/Admin/Resources/User/Pages/CreateUser.php:403
 * @route '/admin/user/create'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Laravilt\Admin\Resources\User\Pages\CreateUser::create
 * @see app/Laravilt/Admin/Resources/User/Pages/CreateUser.php:403
 * @route '/admin/user/create'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})
/**
* @see \App\Laravilt\Admin\Resources\User\Pages\CreateUser::create
 * @see app/Laravilt/Admin/Resources/User/Pages/CreateUser.php:403
 * @route '/admin/user/create'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

    /**
* @see \App\Laravilt\Admin\Resources\User\Pages\CreateUser::create
 * @see app/Laravilt/Admin/Resources/User/Pages/CreateUser.php:403
 * @route '/admin/user/create'
 */
    const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: create.url(options),
        method: 'get',
    })

            /**
* @see \App\Laravilt\Admin\Resources\User\Pages\CreateUser::create
 * @see app/Laravilt/Admin/Resources/User/Pages/CreateUser.php:403
 * @route '/admin/user/create'
 */
        createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url(options),
            method: 'get',
        })
            /**
* @see \App\Laravilt\Admin\Resources\User\Pages\CreateUser::create
 * @see app/Laravilt/Admin/Resources/User/Pages/CreateUser.php:403
 * @route '/admin/user/create'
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
/**
* @see \App\Laravilt\Admin\Resources\User\Pages\EditUser::edit
 * @see app/Laravilt/Admin/Resources/User/Pages/EditUser.php:86
 * @route '/admin/user/{record}/edit'
 */
export const edit = (args: { record: string | number } | [record: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/admin/user/{record}/edit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Laravilt\Admin\Resources\User\Pages\EditUser::edit
 * @see app/Laravilt/Admin/Resources/User/Pages/EditUser.php:86
 * @route '/admin/user/{record}/edit'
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
* @see \App\Laravilt\Admin\Resources\User\Pages\EditUser::edit
 * @see app/Laravilt/Admin/Resources/User/Pages/EditUser.php:86
 * @route '/admin/user/{record}/edit'
 */
edit.get = (args: { record: string | number } | [record: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})
/**
* @see \App\Laravilt\Admin\Resources\User\Pages\EditUser::edit
 * @see app/Laravilt/Admin/Resources/User/Pages/EditUser.php:86
 * @route '/admin/user/{record}/edit'
 */
edit.head = (args: { record: string | number } | [record: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})

    /**
* @see \App\Laravilt\Admin\Resources\User\Pages\EditUser::edit
 * @see app/Laravilt/Admin/Resources/User/Pages/EditUser.php:86
 * @route '/admin/user/{record}/edit'
 */
    const editForm = (args: { record: string | number } | [record: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: edit.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Laravilt\Admin\Resources\User\Pages\EditUser::edit
 * @see app/Laravilt/Admin/Resources/User/Pages/EditUser.php:86
 * @route '/admin/user/{record}/edit'
 */
        editForm.get = (args: { record: string | number } | [record: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: edit.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Laravilt\Admin\Resources\User\Pages\EditUser::edit
 * @see app/Laravilt/Admin/Resources/User/Pages/EditUser.php:86
 * @route '/admin/user/{record}/edit'
 */
        editForm.head = (args: { record: string | number } | [record: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: edit.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    edit.form = editForm
/**
* @see \App\Laravilt\Admin\Resources\User\Pages\ViewUser::view
 * @see app/Laravilt/Admin/Resources/User/Pages/ViewUser.php:80
 * @route '/admin/user/{record}'
 */
export const view = (args: { record: string | number } | [record: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: view.url(args, options),
    method: 'get',
})

view.definition = {
    methods: ["get","head"],
    url: '/admin/user/{record}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Laravilt\Admin\Resources\User\Pages\ViewUser::view
 * @see app/Laravilt/Admin/Resources/User/Pages/ViewUser.php:80
 * @route '/admin/user/{record}'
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
* @see \App\Laravilt\Admin\Resources\User\Pages\ViewUser::view
 * @see app/Laravilt/Admin/Resources/User/Pages/ViewUser.php:80
 * @route '/admin/user/{record}'
 */
view.get = (args: { record: string | number } | [record: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: view.url(args, options),
    method: 'get',
})
/**
* @see \App\Laravilt\Admin\Resources\User\Pages\ViewUser::view
 * @see app/Laravilt/Admin/Resources/User/Pages/ViewUser.php:80
 * @route '/admin/user/{record}'
 */
view.head = (args: { record: string | number } | [record: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: view.url(args, options),
    method: 'head',
})

    /**
* @see \App\Laravilt\Admin\Resources\User\Pages\ViewUser::view
 * @see app/Laravilt/Admin/Resources/User/Pages/ViewUser.php:80
 * @route '/admin/user/{record}'
 */
    const viewForm = (args: { record: string | number } | [record: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: view.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Laravilt\Admin\Resources\User\Pages\ViewUser::view
 * @see app/Laravilt/Admin/Resources/User/Pages/ViewUser.php:80
 * @route '/admin/user/{record}'
 */
        viewForm.get = (args: { record: string | number } | [record: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: view.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Laravilt\Admin\Resources\User\Pages\ViewUser::view
 * @see app/Laravilt/Admin/Resources/User/Pages/ViewUser.php:80
 * @route '/admin/user/{record}'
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
 * @route '/admin/user/reorder'
 */
export const reorder = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: reorder.url(options),
    method: 'post',
})

reorder.definition = {
    methods: ["post"],
    url: '/admin/user/reorder',
} satisfies RouteDefinition<["post"]>

/**
 * @see vendor/laravilt/panel/src/PanelServiceProvider.php:734
 * @route '/admin/user/reorder'
 */
reorder.url = (options?: RouteQueryOptions) => {
    return reorder.definition.url + queryParams(options)
}

/**
 * @see vendor/laravilt/panel/src/PanelServiceProvider.php:734
 * @route '/admin/user/reorder'
 */
reorder.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: reorder.url(options),
    method: 'post',
})

    /**
 * @see vendor/laravilt/panel/src/PanelServiceProvider.php:734
 * @route '/admin/user/reorder'
 */
    const reorderForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: reorder.url(options),
        method: 'post',
    })

            /**
 * @see vendor/laravilt/panel/src/PanelServiceProvider.php:734
 * @route '/admin/user/reorder'
 */
        reorderForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: reorder.url(options),
            method: 'post',
        })
    
    reorder.form = reorderForm
const user = {
    list: Object.assign(list, list7365a2),
create: Object.assign(create, create4f58d6),
edit: Object.assign(edit, edit055014),
view: Object.assign(view, view381131),
column: Object.assign(column, column),
reorder: Object.assign(reorder, reorder),
}

export default user