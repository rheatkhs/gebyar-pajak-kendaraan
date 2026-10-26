import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../../wayfinder'
/**
* @see \App\Laravilt\Admin\Pages\BeritaAcara::create
 * @see app/Laravilt/Admin/Pages/BeritaAcara.php:403
 * @route '/admin/berita-acara'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/admin/berita-acara',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Laravilt\Admin\Pages\BeritaAcara::create
 * @see app/Laravilt/Admin/Pages/BeritaAcara.php:403
 * @route '/admin/berita-acara'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Laravilt\Admin\Pages\BeritaAcara::create
 * @see app/Laravilt/Admin/Pages/BeritaAcara.php:403
 * @route '/admin/berita-acara'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})
/**
* @see \App\Laravilt\Admin\Pages\BeritaAcara::create
 * @see app/Laravilt/Admin/Pages/BeritaAcara.php:403
 * @route '/admin/berita-acara'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

    /**
* @see \App\Laravilt\Admin\Pages\BeritaAcara::create
 * @see app/Laravilt/Admin/Pages/BeritaAcara.php:403
 * @route '/admin/berita-acara'
 */
    const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: create.url(options),
        method: 'get',
    })

            /**
* @see \App\Laravilt\Admin\Pages\BeritaAcara::create
 * @see app/Laravilt/Admin/Pages/BeritaAcara.php:403
 * @route '/admin/berita-acara'
 */
        createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url(options),
            method: 'get',
        })
            /**
* @see \App\Laravilt\Admin\Pages\BeritaAcara::create
 * @see app/Laravilt/Admin/Pages/BeritaAcara.php:403
 * @route '/admin/berita-acara'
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
const BeritaAcara = { create }

export default BeritaAcara