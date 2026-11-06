import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\OperatorController::preview
 * @see app/Http/Controllers/OperatorController.php:167
 * @route '/operator/import/preview'
 */
export const preview = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: preview.url(options),
    method: 'post',
})

preview.definition = {
    methods: ["post"],
    url: '/operator/import/preview',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\OperatorController::preview
 * @see app/Http/Controllers/OperatorController.php:167
 * @route '/operator/import/preview'
 */
preview.url = (options?: RouteQueryOptions) => {
    return preview.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\OperatorController::preview
 * @see app/Http/Controllers/OperatorController.php:167
 * @route '/operator/import/preview'
 */
preview.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: preview.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\OperatorController::preview
 * @see app/Http/Controllers/OperatorController.php:167
 * @route '/operator/import/preview'
 */
    const previewForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: preview.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\OperatorController::preview
 * @see app/Http/Controllers/OperatorController.php:167
 * @route '/operator/import/preview'
 */
        previewForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: preview.url(options),
            method: 'post',
        })
    
    preview.form = previewForm
const importMethod = {
    preview: Object.assign(preview, preview),
}

export default importMethod