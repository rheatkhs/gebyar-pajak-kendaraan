import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
import list7365a2 from './list'
import create4f58d6 from './create'
import edit055014 from './edit'
import view381131 from './view'
import column from './column'
/**
* @see \App\Laravilt\Admin\Resources\Prize\Pages\ListPrize::list
 * @see app/Laravilt/Admin/Resources/Prize/Pages/ListPrize.php:403
 * @route '/admin/prize'
 */
export const list = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: list.url(options),
    method: 'get',
})

list.definition = {
    methods: ["get","head"],
    url: '/admin/prize',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Laravilt\Admin\Resources\Prize\Pages\ListPrize::list
 * @see app/Laravilt/Admin/Resources/Prize/Pages/ListPrize.php:403
 * @route '/admin/prize'
 */
list.url = (options?: RouteQueryOptions) => {
    return list.definition.url + queryParams(options)
}

/**
* @see \App\Laravilt\Admin\Resources\Prize\Pages\ListPrize::list
 * @see app/Laravilt/Admin/Resources/Prize/Pages/ListPrize.php:403
 * @route '/admin/prize'
 */
list.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: list.url(options),
    method: 'get',
})
/**
* @see \App\Laravilt\Admin\Resources\Prize\Pages\ListPrize::list
 * @see app/Laravilt/Admin/Resources/Prize/Pages/ListPrize.php:403
 * @route '/admin/prize'
 */
list.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: list.url(options),
    method: 'head',
})

    /**
* @see \App\Laravilt\Admin\Resources\Prize\Pages\ListPrize::list
 * @see app/Laravilt/Admin/Resources/Prize/Pages/ListPrize.php:403
 * @route '/admin/prize'
 */
    const listForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: list.url(options),
        method: 'get',
    })

            /**
* @see \App\Laravilt\Admin\Resources\Prize\Pages\ListPrize::list
 * @see app/Laravilt/Admin/Resources/Prize/Pages/ListPrize.php:403
 * @route '/admin/prize'
 */
        listForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: list.url(options),
            method: 'get',
        })
            /**
* @see \App\Laravilt\Admin\Resources\Prize\Pages\ListPrize::list
 * @see app/Laravilt/Admin/Resources/Prize/Pages/ListPrize.php:403
 * @route '/admin/prize'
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

    /**
* @see \App\Laravilt\Admin\Resources\Prize\Pages\CreatePrize::create
 * @see app/Laravilt/Admin/Resources/Prize/Pages/CreatePrize.php:403
 * @route '/admin/prize/create'
 */
    const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: create.url(options),
        method: 'get',
    })

            /**
* @see \App\Laravilt\Admin\Resources\Prize\Pages\CreatePrize::create
 * @see app/Laravilt/Admin/Resources/Prize/Pages/CreatePrize.php:403
 * @route '/admin/prize/create'
 */
        createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url(options),
            method: 'get',
        })
            /**
* @see \App\Laravilt\Admin\Resources\Prize\Pages\CreatePrize::create
 * @see app/Laravilt/Admin/Resources/Prize/Pages/CreatePrize.php:403
 * @route '/admin/prize/create'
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
* @see \App\Laravilt\Admin\Resources\Prize\Pages\EditPrize::edit
 * @see app/Laravilt/Admin/Resources/Prize/Pages/EditPrize.php:86
 * @route '/admin/prize/{record}/edit'
 */
export const edit = (args: { record: string | number } | [record: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/admin/prize/{record}/edit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Laravilt\Admin\Resources\Prize\Pages\EditPrize::edit
 * @see app/Laravilt/Admin/Resources/Prize/Pages/EditPrize.php:86
 * @route '/admin/prize/{record}/edit'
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
* @see \App\Laravilt\Admin\Resources\Prize\Pages\EditPrize::edit
 * @see app/Laravilt/Admin/Resources/Prize/Pages/EditPrize.php:86
 * @route '/admin/prize/{record}/edit'
 */
edit.get = (args: { record: string | number } | [record: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})
/**
* @see \App\Laravilt\Admin\Resources\Prize\Pages\EditPrize::edit
 * @see app/Laravilt/Admin/Resources/Prize/Pages/EditPrize.php:86
 * @route '/admin/prize/{record}/edit'
 */
edit.head = (args: { record: string | number } | [record: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})

    /**
* @see \App\Laravilt\Admin\Resources\Prize\Pages\EditPrize::edit
 * @see app/Laravilt/Admin/Resources/Prize/Pages/EditPrize.php:86
 * @route '/admin/prize/{record}/edit'
 */
    const editForm = (args: { record: string | number } | [record: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: edit.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Laravilt\Admin\Resources\Prize\Pages\EditPrize::edit
 * @see app/Laravilt/Admin/Resources/Prize/Pages/EditPrize.php:86
 * @route '/admin/prize/{record}/edit'
 */
        editForm.get = (args: { record: string | number } | [record: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: edit.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Laravilt\Admin\Resources\Prize\Pages\EditPrize::edit
 * @see app/Laravilt/Admin/Resources/Prize/Pages/EditPrize.php:86
 * @route '/admin/prize/{record}/edit'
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
* @see \App\Laravilt\Admin\Resources\Prize\Pages\ViewPrize::view
 * @see app/Laravilt/Admin/Resources/Prize/Pages/ViewPrize.php:80
 * @route '/admin/prize/{record}'
 */
export const view = (args: { record: string | number } | [record: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: view.url(args, options),
    method: 'get',
})

view.definition = {
    methods: ["get","head"],
    url: '/admin/prize/{record}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Laravilt\Admin\Resources\Prize\Pages\ViewPrize::view
 * @see app/Laravilt/Admin/Resources/Prize/Pages/ViewPrize.php:80
 * @route '/admin/prize/{record}'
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
* @see \App\Laravilt\Admin\Resources\Prize\Pages\ViewPrize::view
 * @see app/Laravilt/Admin/Resources/Prize/Pages/ViewPrize.php:80
 * @route '/admin/prize/{record}'
 */
view.get = (args: { record: string | number } | [record: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: view.url(args, options),
    method: 'get',
})
/**
* @see \App\Laravilt\Admin\Resources\Prize\Pages\ViewPrize::view
 * @see app/Laravilt/Admin/Resources/Prize/Pages/ViewPrize.php:80
 * @route '/admin/prize/{record}'
 */
view.head = (args: { record: string | number } | [record: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: view.url(args, options),
    method: 'head',
})

    /**
* @see \App\Laravilt\Admin\Resources\Prize\Pages\ViewPrize::view
 * @see app/Laravilt/Admin/Resources/Prize/Pages/ViewPrize.php:80
 * @route '/admin/prize/{record}'
 */
    const viewForm = (args: { record: string | number } | [record: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: view.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Laravilt\Admin\Resources\Prize\Pages\ViewPrize::view
 * @see app/Laravilt/Admin/Resources/Prize/Pages/ViewPrize.php:80
 * @route '/admin/prize/{record}'
 */
        viewForm.get = (args: { record: string | number } | [record: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: view.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Laravilt\Admin\Resources\Prize\Pages\ViewPrize::view
 * @see app/Laravilt/Admin/Resources/Prize/Pages/ViewPrize.php:80
 * @route '/admin/prize/{record}'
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
 * @route '/admin/prize/reorder'
 */
export const reorder = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: reorder.url(options),
    method: 'post',
})

reorder.definition = {
    methods: ["post"],
    url: '/admin/prize/reorder',
} satisfies RouteDefinition<["post"]>

/**
 * @see vendor/laravilt/panel/src/PanelServiceProvider.php:734
 * @route '/admin/prize/reorder'
 */
reorder.url = (options?: RouteQueryOptions) => {
    return reorder.definition.url + queryParams(options)
}

/**
 * @see vendor/laravilt/panel/src/PanelServiceProvider.php:734
 * @route '/admin/prize/reorder'
 */
reorder.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: reorder.url(options),
    method: 'post',
})

    /**
 * @see vendor/laravilt/panel/src/PanelServiceProvider.php:734
 * @route '/admin/prize/reorder'
 */
    const reorderForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: reorder.url(options),
        method: 'post',
    })

            /**
 * @see vendor/laravilt/panel/src/PanelServiceProvider.php:734
 * @route '/admin/prize/reorder'
 */
        reorderForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: reorder.url(options),
            method: 'post',
        })
    
    reorder.form = reorderForm
const prize = {
    list: Object.assign(list, list7365a2),
create: Object.assign(create, create4f58d6),
edit: Object.assign(edit, edit055014),
view: Object.assign(view, view381131),
column: Object.assign(column, column),
reorder: Object.assign(reorder, reorder),
}

export default prize