import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../../../wayfinder'
/**
* @see \Laravilt\Forms\Http\Controllers\FileUploadController::upload
 * @see vendor/laravilt/forms/src/Http/Controllers/FileUploadController.php:19
 * @route '/uploads'
 */
export const upload = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: upload.url(options),
    method: 'post',
})

upload.definition = {
    methods: ["post"],
    url: '/uploads',
} satisfies RouteDefinition<["post"]>

/**
* @see \Laravilt\Forms\Http\Controllers\FileUploadController::upload
 * @see vendor/laravilt/forms/src/Http/Controllers/FileUploadController.php:19
 * @route '/uploads'
 */
upload.url = (options?: RouteQueryOptions) => {
    return upload.definition.url + queryParams(options)
}

/**
* @see \Laravilt\Forms\Http\Controllers\FileUploadController::upload
 * @see vendor/laravilt/forms/src/Http/Controllers/FileUploadController.php:19
 * @route '/uploads'
 */
upload.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: upload.url(options),
    method: 'post',
})

/**
* @see \Laravilt\Forms\Http\Controllers\FileUploadController::deleteMethod
 * @see vendor/laravilt/forms/src/Http/Controllers/FileUploadController.php:103
 * @route '/uploads'
 */
export const deleteMethod = (options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: deleteMethod.url(options),
    method: 'delete',
})

deleteMethod.definition = {
    methods: ["delete"],
    url: '/uploads',
} satisfies RouteDefinition<["delete"]>

/**
* @see \Laravilt\Forms\Http\Controllers\FileUploadController::deleteMethod
 * @see vendor/laravilt/forms/src/Http/Controllers/FileUploadController.php:103
 * @route '/uploads'
 */
deleteMethod.url = (options?: RouteQueryOptions) => {
    return deleteMethod.definition.url + queryParams(options)
}

/**
* @see \Laravilt\Forms\Http\Controllers\FileUploadController::deleteMethod
 * @see vendor/laravilt/forms/src/Http/Controllers/FileUploadController.php:103
 * @route '/uploads'
 */
deleteMethod.delete = (options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: deleteMethod.url(options),
    method: 'delete',
})

/**
* @see \Laravilt\Forms\Http\Controllers\FileUploadController::temporaryUrl
 * @see vendor/laravilt/forms/src/Http/Controllers/FileUploadController.php:125
 * @route '/uploads/temporary-url'
 */
export const temporaryUrl = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: temporaryUrl.url(options),
    method: 'post',
})

temporaryUrl.definition = {
    methods: ["post"],
    url: '/uploads/temporary-url',
} satisfies RouteDefinition<["post"]>

/**
* @see \Laravilt\Forms\Http\Controllers\FileUploadController::temporaryUrl
 * @see vendor/laravilt/forms/src/Http/Controllers/FileUploadController.php:125
 * @route '/uploads/temporary-url'
 */
temporaryUrl.url = (options?: RouteQueryOptions) => {
    return temporaryUrl.definition.url + queryParams(options)
}

/**
* @see \Laravilt\Forms\Http\Controllers\FileUploadController::temporaryUrl
 * @see vendor/laravilt/forms/src/Http/Controllers/FileUploadController.php:125
 * @route '/uploads/temporary-url'
 */
temporaryUrl.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: temporaryUrl.url(options),
    method: 'post',
})

/**
* @see \Laravilt\Forms\Http\Controllers\FileUploadController::servePrivate
 * @see vendor/laravilt/forms/src/Http/Controllers/FileUploadController.php:152
 * @route '/uploads/private'
 */
export const servePrivate = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: servePrivate.url(options),
    method: 'get',
})

servePrivate.definition = {
    methods: ["get","head"],
    url: '/uploads/private',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Laravilt\Forms\Http\Controllers\FileUploadController::servePrivate
 * @see vendor/laravilt/forms/src/Http/Controllers/FileUploadController.php:152
 * @route '/uploads/private'
 */
servePrivate.url = (options?: RouteQueryOptions) => {
    return servePrivate.definition.url + queryParams(options)
}

/**
* @see \Laravilt\Forms\Http\Controllers\FileUploadController::servePrivate
 * @see vendor/laravilt/forms/src/Http/Controllers/FileUploadController.php:152
 * @route '/uploads/private'
 */
servePrivate.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: servePrivate.url(options),
    method: 'get',
})
/**
* @see \Laravilt\Forms\Http\Controllers\FileUploadController::servePrivate
 * @see vendor/laravilt/forms/src/Http/Controllers/FileUploadController.php:152
 * @route '/uploads/private'
 */
servePrivate.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: servePrivate.url(options),
    method: 'head',
})
const FileUploadController = { upload, deleteMethod, temporaryUrl, servePrivate, delete: deleteMethod }

export default FileUploadController