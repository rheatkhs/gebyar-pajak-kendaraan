import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../../wayfinder'
/**
* @see \App\Laravilt\Admin\Pages\Stage::create
 * @see app/Laravilt/Admin/Pages/Stage.php:403
 * @route '/admin/stage'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/admin/stage',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Laravilt\Admin\Pages\Stage::create
 * @see app/Laravilt/Admin/Pages/Stage.php:403
 * @route '/admin/stage'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Laravilt\Admin\Pages\Stage::create
 * @see app/Laravilt/Admin/Pages/Stage.php:403
 * @route '/admin/stage'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})
/**
* @see \App\Laravilt\Admin\Pages\Stage::create
 * @see app/Laravilt/Admin/Pages/Stage.php:403
 * @route '/admin/stage'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

    /**
* @see \App\Laravilt\Admin\Pages\Stage::create
 * @see app/Laravilt/Admin/Pages/Stage.php:403
 * @route '/admin/stage'
 */
    const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: create.url(options),
        method: 'get',
    })

            /**
* @see \App\Laravilt\Admin\Pages\Stage::create
 * @see app/Laravilt/Admin/Pages/Stage.php:403
 * @route '/admin/stage'
 */
        createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url(options),
            method: 'get',
        })
            /**
* @see \App\Laravilt\Admin\Pages\Stage::create
 * @see app/Laravilt/Admin/Pages/Stage.php:403
 * @route '/admin/stage'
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
const Stage = { create }

export default Stage