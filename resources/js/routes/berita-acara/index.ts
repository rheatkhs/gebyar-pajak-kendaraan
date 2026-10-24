import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../wayfinder'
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
const beritaAcara = {
    view: Object.assign(view, view),
pdf: Object.assign(pdf, pdf),
}

export default beritaAcara