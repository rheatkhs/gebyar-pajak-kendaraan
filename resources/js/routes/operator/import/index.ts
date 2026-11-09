import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\OperatorController::preview
 * @see app/Http/Controllers/OperatorController.php:177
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
 * @see app/Http/Controllers/OperatorController.php:177
 * @route '/operator/import/preview'
 */
preview.url = (options?: RouteQueryOptions) => {
    return preview.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\OperatorController::preview
 * @see app/Http/Controllers/OperatorController.php:177
 * @route '/operator/import/preview'
 */
preview.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: preview.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\OperatorController::preview
 * @see app/Http/Controllers/OperatorController.php:177
 * @route '/operator/import/preview'
 */
    const previewForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: preview.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\OperatorController::preview
 * @see app/Http/Controllers/OperatorController.php:177
 * @route '/operator/import/preview'
 */
        previewForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: preview.url(options),
            method: 'post',
        })
    
    preview.form = previewForm
/**
* @see \App\Http\Controllers\OperatorController::batch
 * @see app/Http/Controllers/OperatorController.php:208
 * @route '/operator/import/batch'
 */
export const batch = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: batch.url(options),
    method: 'post',
})

batch.definition = {
    methods: ["post"],
    url: '/operator/import/batch',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\OperatorController::batch
 * @see app/Http/Controllers/OperatorController.php:208
 * @route '/operator/import/batch'
 */
batch.url = (options?: RouteQueryOptions) => {
    return batch.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\OperatorController::batch
 * @see app/Http/Controllers/OperatorController.php:208
 * @route '/operator/import/batch'
 */
batch.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: batch.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\OperatorController::batch
 * @see app/Http/Controllers/OperatorController.php:208
 * @route '/operator/import/batch'
 */
    const batchForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: batch.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\OperatorController::batch
 * @see app/Http/Controllers/OperatorController.php:208
 * @route '/operator/import/batch'
 */
        batchForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: batch.url(options),
            method: 'post',
        })
    
    batch.form = batchForm
const importMethod = {
    preview: Object.assign(preview, preview),
batch: Object.assign(batch, batch),
}

export default importMethod