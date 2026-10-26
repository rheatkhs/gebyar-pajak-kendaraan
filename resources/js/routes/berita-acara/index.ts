import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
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
* @see \App\Http\Controllers\BeritaAcaraController::pdf
 * @see app/Http/Controllers/BeritaAcaraController.php:39
 * @route '/berita-acara/pdf'
 */
export const pdf = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: pdf.url(options),
    method: 'get',
})

pdf.definition = {
    methods: ["get","head"],
    url: '/berita-acara/pdf',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\BeritaAcaraController::pdf
 * @see app/Http/Controllers/BeritaAcaraController.php:39
 * @route '/berita-acara/pdf'
 */
pdf.url = (options?: RouteQueryOptions) => {
    return pdf.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\BeritaAcaraController::pdf
 * @see app/Http/Controllers/BeritaAcaraController.php:39
 * @route '/berita-acara/pdf'
 */
pdf.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: pdf.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\BeritaAcaraController::pdf
 * @see app/Http/Controllers/BeritaAcaraController.php:39
 * @route '/berita-acara/pdf'
 */
pdf.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: pdf.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\BeritaAcaraController::pdf
 * @see app/Http/Controllers/BeritaAcaraController.php:39
 * @route '/berita-acara/pdf'
 */
    const pdfForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: pdf.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\BeritaAcaraController::pdf
 * @see app/Http/Controllers/BeritaAcaraController.php:39
 * @route '/berita-acara/pdf'
 */
        pdfForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: pdf.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\BeritaAcaraController::pdf
 * @see app/Http/Controllers/BeritaAcaraController.php:39
 * @route '/berita-acara/pdf'
 */
        pdfForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: pdf.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    pdf.form = pdfForm
const beritaAcara = {
    view: Object.assign(view, view),
pdf: Object.assign(pdf, pdf),
}

export default beritaAcara