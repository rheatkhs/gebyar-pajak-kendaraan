import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\StageController::index
* @see app/Http/Controllers/StageController.php:19
* @route '/stage'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/stage',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\StageController::index
* @see app/Http/Controllers/StageController.php:19
* @route '/stage'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\StageController::index
* @see app/Http/Controllers/StageController.php:19
* @route '/stage'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StageController::index
* @see app/Http/Controllers/StageController.php:19
* @route '/stage'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\StageController::index
* @see app/Http/Controllers/StageController.php:19
* @route '/stage'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StageController::index
* @see app/Http/Controllers/StageController.php:19
* @route '/stage'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StageController::index
* @see app/Http/Controllers/StageController.php:19
* @route '/stage'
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
* @see \App\Http\Controllers\StageController::stream
* @see app/Http/Controllers/StageController.php:33
* @route '/stage/stream'
*/
export const stream = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: stream.url(options),
    method: 'get',
})

stream.definition = {
    methods: ["get","head"],
    url: '/stage/stream',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\StageController::stream
* @see app/Http/Controllers/StageController.php:33
* @route '/stage/stream'
*/
stream.url = (options?: RouteQueryOptions) => {
    return stream.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\StageController::stream
* @see app/Http/Controllers/StageController.php:33
* @route '/stage/stream'
*/
stream.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: stream.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StageController::stream
* @see app/Http/Controllers/StageController.php:33
* @route '/stage/stream'
*/
stream.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: stream.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\StageController::stream
* @see app/Http/Controllers/StageController.php:33
* @route '/stage/stream'
*/
const streamForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: stream.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StageController::stream
* @see app/Http/Controllers/StageController.php:33
* @route '/stage/stream'
*/
streamForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: stream.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StageController::stream
* @see app/Http/Controllers/StageController.php:33
* @route '/stage/stream'
*/
streamForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: stream.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

stream.form = streamForm

/**
* @see \App\Http\Controllers\StageController::poll
* @see app/Http/Controllers/StageController.php:93
* @route '/stage/poll'
*/
export const poll = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: poll.url(options),
    method: 'get',
})

poll.definition = {
    methods: ["get","head"],
    url: '/stage/poll',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\StageController::poll
* @see app/Http/Controllers/StageController.php:93
* @route '/stage/poll'
*/
poll.url = (options?: RouteQueryOptions) => {
    return poll.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\StageController::poll
* @see app/Http/Controllers/StageController.php:93
* @route '/stage/poll'
*/
poll.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: poll.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StageController::poll
* @see app/Http/Controllers/StageController.php:93
* @route '/stage/poll'
*/
poll.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: poll.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\StageController::poll
* @see app/Http/Controllers/StageController.php:93
* @route '/stage/poll'
*/
const pollForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: poll.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StageController::poll
* @see app/Http/Controllers/StageController.php:93
* @route '/stage/poll'
*/
pollForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: poll.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StageController::poll
* @see app/Http/Controllers/StageController.php:93
* @route '/stage/poll'
*/
pollForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: poll.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

poll.form = pollForm

const StageController = { index, stream, poll }

export default StageController