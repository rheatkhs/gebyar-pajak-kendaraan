import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../../wayfinder'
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
* @see \Laravilt\Forms\Http\Controllers\FileUploadController::upload
 * @see vendor/laravilt/forms/src/Http/Controllers/FileUploadController.php:19
 * @route '/uploads'
 */
    const uploadForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: upload.url(options),
        method: 'post',
    })

            /**
* @see \Laravilt\Forms\Http\Controllers\FileUploadController::upload
 * @see vendor/laravilt/forms/src/Http/Controllers/FileUploadController.php:19
 * @route '/uploads'
 */
        uploadForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: upload.url(options),
            method: 'post',
        })
    
    upload.form = uploadForm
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
* @see \Laravilt\Forms\Http\Controllers\FileUploadController::deleteMethod
 * @see vendor/laravilt/forms/src/Http/Controllers/FileUploadController.php:103
 * @route '/uploads'
 */
    const deleteMethodForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: deleteMethod.url({
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \Laravilt\Forms\Http\Controllers\FileUploadController::deleteMethod
 * @see vendor/laravilt/forms/src/Http/Controllers/FileUploadController.php:103
 * @route '/uploads'
 */
        deleteMethodForm.delete = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: deleteMethod.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    deleteMethod.form = deleteMethodForm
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
* @see \Laravilt\Forms\Http\Controllers\FileUploadController::temporaryUrl
 * @see vendor/laravilt/forms/src/Http/Controllers/FileUploadController.php:125
 * @route '/uploads/temporary-url'
 */
    const temporaryUrlForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: temporaryUrl.url(options),
        method: 'post',
    })

            /**
* @see \Laravilt\Forms\Http\Controllers\FileUploadController::temporaryUrl
 * @see vendor/laravilt/forms/src/Http/Controllers/FileUploadController.php:125
 * @route '/uploads/temporary-url'
 */
        temporaryUrlForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: temporaryUrl.url(options),
            method: 'post',
        })
    
    temporaryUrl.form = temporaryUrlForm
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

    /**
* @see \Laravilt\Forms\Http\Controllers\FileUploadController::servePrivate
 * @see vendor/laravilt/forms/src/Http/Controllers/FileUploadController.php:152
 * @route '/uploads/private'
 */
    const servePrivateForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: servePrivate.url(options),
        method: 'get',
    })

            /**
* @see \Laravilt\Forms\Http\Controllers\FileUploadController::servePrivate
 * @see vendor/laravilt/forms/src/Http/Controllers/FileUploadController.php:152
 * @route '/uploads/private'
 */
        servePrivateForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: servePrivate.url(options),
            method: 'get',
        })
            /**
* @see \Laravilt\Forms\Http\Controllers\FileUploadController::servePrivate
 * @see vendor/laravilt/forms/src/Http/Controllers/FileUploadController.php:152
 * @route '/uploads/private'
 */
        servePrivateForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: servePrivate.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    servePrivate.form = servePrivateForm
const FileUploadController = { upload, deleteMethod, temporaryUrl, servePrivate, delete: deleteMethod }

export default FileUploadController