import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \Laravilt\Notifications\Http\Controllers\NotificationController::index
 * @see vendor/laravilt/notifications/src/Http/Controllers/NotificationController.php:16
 * @route '/admin/notifications'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/admin/notifications',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Laravilt\Notifications\Http\Controllers\NotificationController::index
 * @see vendor/laravilt/notifications/src/Http/Controllers/NotificationController.php:16
 * @route '/admin/notifications'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \Laravilt\Notifications\Http\Controllers\NotificationController::index
 * @see vendor/laravilt/notifications/src/Http/Controllers/NotificationController.php:16
 * @route '/admin/notifications'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \Laravilt\Notifications\Http\Controllers\NotificationController::index
 * @see vendor/laravilt/notifications/src/Http/Controllers/NotificationController.php:16
 * @route '/admin/notifications'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \Laravilt\Notifications\Http\Controllers\NotificationController::index
 * @see vendor/laravilt/notifications/src/Http/Controllers/NotificationController.php:16
 * @route '/admin/notifications'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \Laravilt\Notifications\Http\Controllers\NotificationController::index
 * @see vendor/laravilt/notifications/src/Http/Controllers/NotificationController.php:16
 * @route '/admin/notifications'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \Laravilt\Notifications\Http\Controllers\NotificationController::index
 * @see vendor/laravilt/notifications/src/Http/Controllers/NotificationController.php:16
 * @route '/admin/notifications'
 */
        indexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    index.form = indexForm
/**
* @see \Laravilt\Notifications\Http\Controllers\NotificationController::unread
 * @see vendor/laravilt/notifications/src/Http/Controllers/NotificationController.php:41
 * @route '/admin/notifications/unread'
 */
export const unread = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: unread.url(options),
    method: 'get',
})

unread.definition = {
    methods: ["get","head"],
    url: '/admin/notifications/unread',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Laravilt\Notifications\Http\Controllers\NotificationController::unread
 * @see vendor/laravilt/notifications/src/Http/Controllers/NotificationController.php:41
 * @route '/admin/notifications/unread'
 */
unread.url = (options?: RouteQueryOptions) => {
    return unread.definition.url + queryParams(options)
}

/**
* @see \Laravilt\Notifications\Http\Controllers\NotificationController::unread
 * @see vendor/laravilt/notifications/src/Http/Controllers/NotificationController.php:41
 * @route '/admin/notifications/unread'
 */
unread.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: unread.url(options),
    method: 'get',
})
/**
* @see \Laravilt\Notifications\Http\Controllers\NotificationController::unread
 * @see vendor/laravilt/notifications/src/Http/Controllers/NotificationController.php:41
 * @route '/admin/notifications/unread'
 */
unread.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: unread.url(options),
    method: 'head',
})

    /**
* @see \Laravilt\Notifications\Http\Controllers\NotificationController::unread
 * @see vendor/laravilt/notifications/src/Http/Controllers/NotificationController.php:41
 * @route '/admin/notifications/unread'
 */
    const unreadForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: unread.url(options),
        method: 'get',
    })

            /**
* @see \Laravilt\Notifications\Http\Controllers\NotificationController::unread
 * @see vendor/laravilt/notifications/src/Http/Controllers/NotificationController.php:41
 * @route '/admin/notifications/unread'
 */
        unreadForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: unread.url(options),
            method: 'get',
        })
            /**
* @see \Laravilt\Notifications\Http\Controllers\NotificationController::unread
 * @see vendor/laravilt/notifications/src/Http/Controllers/NotificationController.php:41
 * @route '/admin/notifications/unread'
 */
        unreadForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: unread.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    unread.form = unreadForm
/**
* @see \Laravilt\Notifications\Http\Controllers\NotificationController::markAsRead
 * @see vendor/laravilt/notifications/src/Http/Controllers/NotificationController.php:64
 * @route '/admin/notifications/{id}/read'
 */
export const markAsRead = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: markAsRead.url(args, options),
    method: 'post',
})

markAsRead.definition = {
    methods: ["post"],
    url: '/admin/notifications/{id}/read',
} satisfies RouteDefinition<["post"]>

/**
* @see \Laravilt\Notifications\Http\Controllers\NotificationController::markAsRead
 * @see vendor/laravilt/notifications/src/Http/Controllers/NotificationController.php:64
 * @route '/admin/notifications/{id}/read'
 */
markAsRead.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return markAsRead.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Laravilt\Notifications\Http\Controllers\NotificationController::markAsRead
 * @see vendor/laravilt/notifications/src/Http/Controllers/NotificationController.php:64
 * @route '/admin/notifications/{id}/read'
 */
markAsRead.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: markAsRead.url(args, options),
    method: 'post',
})

    /**
* @see \Laravilt\Notifications\Http\Controllers\NotificationController::markAsRead
 * @see vendor/laravilt/notifications/src/Http/Controllers/NotificationController.php:64
 * @route '/admin/notifications/{id}/read'
 */
    const markAsReadForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: markAsRead.url(args, options),
        method: 'post',
    })

            /**
* @see \Laravilt\Notifications\Http\Controllers\NotificationController::markAsRead
 * @see vendor/laravilt/notifications/src/Http/Controllers/NotificationController.php:64
 * @route '/admin/notifications/{id}/read'
 */
        markAsReadForm.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: markAsRead.url(args, options),
            method: 'post',
        })
    
    markAsRead.form = markAsReadForm
/**
* @see \Laravilt\Notifications\Http\Controllers\NotificationController::markAllAsRead
 * @see vendor/laravilt/notifications/src/Http/Controllers/NotificationController.php:84
 * @route '/admin/notifications/read-all'
 */
export const markAllAsRead = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: markAllAsRead.url(options),
    method: 'post',
})

markAllAsRead.definition = {
    methods: ["post"],
    url: '/admin/notifications/read-all',
} satisfies RouteDefinition<["post"]>

/**
* @see \Laravilt\Notifications\Http\Controllers\NotificationController::markAllAsRead
 * @see vendor/laravilt/notifications/src/Http/Controllers/NotificationController.php:84
 * @route '/admin/notifications/read-all'
 */
markAllAsRead.url = (options?: RouteQueryOptions) => {
    return markAllAsRead.definition.url + queryParams(options)
}

/**
* @see \Laravilt\Notifications\Http\Controllers\NotificationController::markAllAsRead
 * @see vendor/laravilt/notifications/src/Http/Controllers/NotificationController.php:84
 * @route '/admin/notifications/read-all'
 */
markAllAsRead.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: markAllAsRead.url(options),
    method: 'post',
})

    /**
* @see \Laravilt\Notifications\Http\Controllers\NotificationController::markAllAsRead
 * @see vendor/laravilt/notifications/src/Http/Controllers/NotificationController.php:84
 * @route '/admin/notifications/read-all'
 */
    const markAllAsReadForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: markAllAsRead.url(options),
        method: 'post',
    })

            /**
* @see \Laravilt\Notifications\Http\Controllers\NotificationController::markAllAsRead
 * @see vendor/laravilt/notifications/src/Http/Controllers/NotificationController.php:84
 * @route '/admin/notifications/read-all'
 */
        markAllAsReadForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: markAllAsRead.url(options),
            method: 'post',
        })
    
    markAllAsRead.form = markAllAsReadForm
/**
* @see \Laravilt\Notifications\Http\Controllers\NotificationController::destroy
 * @see vendor/laravilt/notifications/src/Http/Controllers/NotificationController.php:100
 * @route '/admin/notifications/{id}'
 */
export const destroy = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/admin/notifications/{id}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \Laravilt\Notifications\Http\Controllers\NotificationController::destroy
 * @see vendor/laravilt/notifications/src/Http/Controllers/NotificationController.php:100
 * @route '/admin/notifications/{id}'
 */
destroy.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return destroy.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Laravilt\Notifications\Http\Controllers\NotificationController::destroy
 * @see vendor/laravilt/notifications/src/Http/Controllers/NotificationController.php:100
 * @route '/admin/notifications/{id}'
 */
destroy.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \Laravilt\Notifications\Http\Controllers\NotificationController::destroy
 * @see vendor/laravilt/notifications/src/Http/Controllers/NotificationController.php:100
 * @route '/admin/notifications/{id}'
 */
    const destroyForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \Laravilt\Notifications\Http\Controllers\NotificationController::destroy
 * @see vendor/laravilt/notifications/src/Http/Controllers/NotificationController.php:100
 * @route '/admin/notifications/{id}'
 */
        destroyForm.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
/**
* @see \Laravilt\Notifications\Http\Controllers\NotificationController::destroyAll
 * @see vendor/laravilt/notifications/src/Http/Controllers/NotificationController.php:120
 * @route '/admin/notifications'
 */
export const destroyAll = (options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroyAll.url(options),
    method: 'delete',
})

destroyAll.definition = {
    methods: ["delete"],
    url: '/admin/notifications',
} satisfies RouteDefinition<["delete"]>

/**
* @see \Laravilt\Notifications\Http\Controllers\NotificationController::destroyAll
 * @see vendor/laravilt/notifications/src/Http/Controllers/NotificationController.php:120
 * @route '/admin/notifications'
 */
destroyAll.url = (options?: RouteQueryOptions) => {
    return destroyAll.definition.url + queryParams(options)
}

/**
* @see \Laravilt\Notifications\Http\Controllers\NotificationController::destroyAll
 * @see vendor/laravilt/notifications/src/Http/Controllers/NotificationController.php:120
 * @route '/admin/notifications'
 */
destroyAll.delete = (options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroyAll.url(options),
    method: 'delete',
})

    /**
* @see \Laravilt\Notifications\Http\Controllers\NotificationController::destroyAll
 * @see vendor/laravilt/notifications/src/Http/Controllers/NotificationController.php:120
 * @route '/admin/notifications'
 */
    const destroyAllForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroyAll.url({
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \Laravilt\Notifications\Http\Controllers\NotificationController::destroyAll
 * @see vendor/laravilt/notifications/src/Http/Controllers/NotificationController.php:120
 * @route '/admin/notifications'
 */
        destroyAllForm.delete = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroyAll.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroyAll.form = destroyAllForm
const notifications = {
    index: Object.assign(index, index),
unread: Object.assign(unread, unread),
markAsRead: Object.assign(markAsRead, markAsRead),
markAllAsRead: Object.assign(markAllAsRead, markAllAsRead),
destroy: Object.assign(destroy, destroy),
destroyAll: Object.assign(destroyAll, destroyAll),
}

export default notifications