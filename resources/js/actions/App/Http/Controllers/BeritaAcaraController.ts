import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\BeritaAcaraController::view
 * @see app/Http/Controllers/BeritaAcaraController.php:16
 * @route '/berita-acara'
 */
export const view = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: view.url(options),
    method: 'get',
})

view.definition = {
    methods: ["get","head"],
    url: '/berita-acara',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\BeritaAcaraController::view
 * @see app/Http/Controllers/BeritaAcaraController.php:16
 * @route '/berita-acara'
 */
view.url = (options?: RouteQueryOptions) => {
    return view.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\BeritaAcaraController::view
 * @see app/Http/Controllers/BeritaAcaraController.php:16
 * @route '/berita-acara'
 */
view.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: view.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\BeritaAcaraController::view
 * @see app/Http/Controllers/BeritaAcaraController.php:16
 * @route '/berita-acara'
 */
view.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: view.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\BeritaAcaraController::view
 * @see app/Http/Controllers/BeritaAcaraController.php:16
 * @route '/berita-acara'
 */
    const viewForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: view.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\BeritaAcaraController::view
 * @see app/Http/Controllers/BeritaAcaraController.php:16
 * @route '/berita-acara'
 */
        viewForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: view.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\BeritaAcaraController::view
 * @see app/Http/Controllers/BeritaAcaraController.php:16
 * @route '/berita-acara'
 */
        viewForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: view.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    view.form = viewForm
/**
* @see \App\Http\Controllers\BeritaAcaraController::downloadPdf
 * @see app/Http/Controllers/BeritaAcaraController.php:39
 * @route '/berita-acara/pdf'
 */
export const downloadPdf = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: downloadPdf.url(options),
    method: 'get',
})

downloadPdf.definition = {
    methods: ["get","head"],
    url: '/berita-acara/pdf',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\BeritaAcaraController::downloadPdf
 * @see app/Http/Controllers/BeritaAcaraController.php:39
 * @route '/berita-acara/pdf'
 */
downloadPdf.url = (options?: RouteQueryOptions) => {
    return downloadPdf.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\BeritaAcaraController::downloadPdf
 * @see app/Http/Controllers/BeritaAcaraController.php:39
 * @route '/berita-acara/pdf'
 */
downloadPdf.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: downloadPdf.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\BeritaAcaraController::downloadPdf
 * @see app/Http/Controllers/BeritaAcaraController.php:39
 * @route '/berita-acara/pdf'
 */
downloadPdf.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: downloadPdf.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\BeritaAcaraController::downloadPdf
 * @see app/Http/Controllers/BeritaAcaraController.php:39
 * @route '/berita-acara/pdf'
 */
    const downloadPdfForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: downloadPdf.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\BeritaAcaraController::downloadPdf
 * @see app/Http/Controllers/BeritaAcaraController.php:39
 * @route '/berita-acara/pdf'
 */
        downloadPdfForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: downloadPdf.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\BeritaAcaraController::downloadPdf
 * @see app/Http/Controllers/BeritaAcaraController.php:39
 * @route '/berita-acara/pdf'
 */
        downloadPdfForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: downloadPdf.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    downloadPdf.form = downloadPdfForm
const BeritaAcaraController = { view, downloadPdf }

export default BeritaAcaraController