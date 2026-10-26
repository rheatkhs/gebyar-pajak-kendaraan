import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../../wayfinder'
/**
* @see \App\Laravilt\Admin\Pages\Operator::create
 * @see app/Laravilt/Admin/Pages/Operator.php:403
 * @route '/admin/operator'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/admin/operator',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Laravilt\Admin\Pages\Operator::create
 * @see app/Laravilt/Admin/Pages/Operator.php:403
 * @route '/admin/operator'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Laravilt\Admin\Pages\Operator::create
 * @see app/Laravilt/Admin/Pages/Operator.php:403
 * @route '/admin/operator'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})
/**
* @see \App\Laravilt\Admin\Pages\Operator::create
 * @see app/Laravilt/Admin/Pages/Operator.php:403
 * @route '/admin/operator'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

    /**
* @see \App\Laravilt\Admin\Pages\Operator::create
 * @see app/Laravilt/Admin/Pages/Operator.php:403
 * @route '/admin/operator'
 */
    const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: create.url(options),
        method: 'get',
    })

            /**
* @see \App\Laravilt\Admin\Pages\Operator::create
 * @see app/Laravilt/Admin/Pages/Operator.php:403
 * @route '/admin/operator'
 */
        createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url(options),
            method: 'get',
        })
            /**
* @see \App\Laravilt\Admin\Pages\Operator::create
 * @see app/Laravilt/Admin/Pages/Operator.php:403
 * @route '/admin/operator'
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
const Operator = { create }

export default Operator