import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\StageController::index
* @see app/Http/Controllers/StageController.php:27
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
* @see app/Http/Controllers/StageController.php:27
* @route '/stage'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\StageController::index
* @see app/Http/Controllers/StageController.php:27
* @route '/stage'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StageController::index
* @see app/Http/Controllers/StageController.php:27
* @route '/stage'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\StageController::index
* @see app/Http/Controllers/StageController.php:27
* @route '/stage'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StageController::index
* @see app/Http/Controllers/StageController.php:27
* @route '/stage'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StageController::index
* @see app/Http/Controllers/StageController.php:27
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
* @see \App\Http\Controllers\StageController::winners
* @see app/Http/Controllers/StageController.php:41
* @route '/stage/winners'
*/
export const winners = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: winners.url(options),
    method: 'get',
})

winners.definition = {
    methods: ["get","head"],
    url: '/stage/winners',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\StageController::winners
* @see app/Http/Controllers/StageController.php:41
* @route '/stage/winners'
*/
winners.url = (options?: RouteQueryOptions) => {
    return winners.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\StageController::winners
* @see app/Http/Controllers/StageController.php:41
* @route '/stage/winners'
*/
winners.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: winners.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StageController::winners
* @see app/Http/Controllers/StageController.php:41
* @route '/stage/winners'
*/
winners.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: winners.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\StageController::winners
* @see app/Http/Controllers/StageController.php:41
* @route '/stage/winners'
*/
const winnersForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: winners.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StageController::winners
* @see app/Http/Controllers/StageController.php:41
* @route '/stage/winners'
*/
winnersForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: winners.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StageController::winners
* @see app/Http/Controllers/StageController.php:41
* @route '/stage/winners'
*/
winnersForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: winners.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

winners.form = winnersForm

/**
* @see \App\Http\Controllers\StageController::restoWinners
* @see app/Http/Controllers/StageController.php:58
* @route '/stage/resto'
*/
export const restoWinners = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: restoWinners.url(options),
    method: 'get',
})

restoWinners.definition = {
    methods: ["get","head"],
    url: '/stage/resto',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\StageController::restoWinners
* @see app/Http/Controllers/StageController.php:58
* @route '/stage/resto'
*/
restoWinners.url = (options?: RouteQueryOptions) => {
    return restoWinners.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\StageController::restoWinners
* @see app/Http/Controllers/StageController.php:58
* @route '/stage/resto'
*/
restoWinners.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: restoWinners.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StageController::restoWinners
* @see app/Http/Controllers/StageController.php:58
* @route '/stage/resto'
*/
restoWinners.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: restoWinners.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\StageController::restoWinners
* @see app/Http/Controllers/StageController.php:58
* @route '/stage/resto'
*/
const restoWinnersForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: restoWinners.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StageController::restoWinners
* @see app/Http/Controllers/StageController.php:58
* @route '/stage/resto'
*/
restoWinnersForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: restoWinners.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StageController::restoWinners
* @see app/Http/Controllers/StageController.php:58
* @route '/stage/resto'
*/
restoWinnersForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: restoWinners.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

restoWinners.form = restoWinnersForm

/**
* @see \App\Http\Controllers\StageController::hotelWinners
* @see app/Http/Controllers/StageController.php:69
* @route '/stage/hotel'
*/
export const hotelWinners = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: hotelWinners.url(options),
    method: 'get',
})

hotelWinners.definition = {
    methods: ["get","head"],
    url: '/stage/hotel',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\StageController::hotelWinners
* @see app/Http/Controllers/StageController.php:69
* @route '/stage/hotel'
*/
hotelWinners.url = (options?: RouteQueryOptions) => {
    return hotelWinners.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\StageController::hotelWinners
* @see app/Http/Controllers/StageController.php:69
* @route '/stage/hotel'
*/
hotelWinners.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: hotelWinners.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StageController::hotelWinners
* @see app/Http/Controllers/StageController.php:69
* @route '/stage/hotel'
*/
hotelWinners.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: hotelWinners.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\StageController::hotelWinners
* @see app/Http/Controllers/StageController.php:69
* @route '/stage/hotel'
*/
const hotelWinnersForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: hotelWinners.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StageController::hotelWinners
* @see app/Http/Controllers/StageController.php:69
* @route '/stage/hotel'
*/
hotelWinnersForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: hotelWinners.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StageController::hotelWinners
* @see app/Http/Controllers/StageController.php:69
* @route '/stage/hotel'
*/
hotelWinnersForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: hotelWinners.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

hotelWinners.form = hotelWinnersForm

/**
* @see \App\Http\Controllers\StageController::restoHotelWinners
* @see app/Http/Controllers/StageController.php:80
* @route '/stage/resto-hotel'
*/
const restoHotelWinnersf2bc4ea3aeee93bed9b764184bc58167 = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: restoHotelWinnersf2bc4ea3aeee93bed9b764184bc58167.url(options),
    method: 'get',
})

restoHotelWinnersf2bc4ea3aeee93bed9b764184bc58167.definition = {
    methods: ["get","head"],
    url: '/stage/resto-hotel',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\StageController::restoHotelWinners
* @see app/Http/Controllers/StageController.php:80
* @route '/stage/resto-hotel'
*/
restoHotelWinnersf2bc4ea3aeee93bed9b764184bc58167.url = (options?: RouteQueryOptions) => {
    return restoHotelWinnersf2bc4ea3aeee93bed9b764184bc58167.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\StageController::restoHotelWinners
* @see app/Http/Controllers/StageController.php:80
* @route '/stage/resto-hotel'
*/
restoHotelWinnersf2bc4ea3aeee93bed9b764184bc58167.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: restoHotelWinnersf2bc4ea3aeee93bed9b764184bc58167.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StageController::restoHotelWinners
* @see app/Http/Controllers/StageController.php:80
* @route '/stage/resto-hotel'
*/
restoHotelWinnersf2bc4ea3aeee93bed9b764184bc58167.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: restoHotelWinnersf2bc4ea3aeee93bed9b764184bc58167.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\StageController::restoHotelWinners
* @see app/Http/Controllers/StageController.php:80
* @route '/stage/resto-hotel'
*/
const restoHotelWinnersf2bc4ea3aeee93bed9b764184bc58167Form = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: restoHotelWinnersf2bc4ea3aeee93bed9b764184bc58167.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StageController::restoHotelWinners
* @see app/Http/Controllers/StageController.php:80
* @route '/stage/resto-hotel'
*/
restoHotelWinnersf2bc4ea3aeee93bed9b764184bc58167Form.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: restoHotelWinnersf2bc4ea3aeee93bed9b764184bc58167.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StageController::restoHotelWinners
* @see app/Http/Controllers/StageController.php:80
* @route '/stage/resto-hotel'
*/
restoHotelWinnersf2bc4ea3aeee93bed9b764184bc58167Form.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: restoHotelWinnersf2bc4ea3aeee93bed9b764184bc58167.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

restoHotelWinnersf2bc4ea3aeee93bed9b764184bc58167.form = restoHotelWinnersf2bc4ea3aeee93bed9b764184bc58167Form
/**
* @see \App\Http\Controllers\StageController::restoHotelWinners
* @see app/Http/Controllers/StageController.php:80
* @route '/stage/resto-hotel-kkpd'
*/
const restoHotelWinners7399b57e7f375ab076964e72061dc99d = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: restoHotelWinners7399b57e7f375ab076964e72061dc99d.url(options),
    method: 'get',
})

restoHotelWinners7399b57e7f375ab076964e72061dc99d.definition = {
    methods: ["get","head"],
    url: '/stage/resto-hotel-kkpd',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\StageController::restoHotelWinners
* @see app/Http/Controllers/StageController.php:80
* @route '/stage/resto-hotel-kkpd'
*/
restoHotelWinners7399b57e7f375ab076964e72061dc99d.url = (options?: RouteQueryOptions) => {
    return restoHotelWinners7399b57e7f375ab076964e72061dc99d.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\StageController::restoHotelWinners
* @see app/Http/Controllers/StageController.php:80
* @route '/stage/resto-hotel-kkpd'
*/
restoHotelWinners7399b57e7f375ab076964e72061dc99d.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: restoHotelWinners7399b57e7f375ab076964e72061dc99d.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StageController::restoHotelWinners
* @see app/Http/Controllers/StageController.php:80
* @route '/stage/resto-hotel-kkpd'
*/
restoHotelWinners7399b57e7f375ab076964e72061dc99d.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: restoHotelWinners7399b57e7f375ab076964e72061dc99d.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\StageController::restoHotelWinners
* @see app/Http/Controllers/StageController.php:80
* @route '/stage/resto-hotel-kkpd'
*/
const restoHotelWinners7399b57e7f375ab076964e72061dc99dForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: restoHotelWinners7399b57e7f375ab076964e72061dc99d.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StageController::restoHotelWinners
* @see app/Http/Controllers/StageController.php:80
* @route '/stage/resto-hotel-kkpd'
*/
restoHotelWinners7399b57e7f375ab076964e72061dc99dForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: restoHotelWinners7399b57e7f375ab076964e72061dc99d.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StageController::restoHotelWinners
* @see app/Http/Controllers/StageController.php:80
* @route '/stage/resto-hotel-kkpd'
*/
restoHotelWinners7399b57e7f375ab076964e72061dc99dForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: restoHotelWinners7399b57e7f375ab076964e72061dc99d.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

restoHotelWinners7399b57e7f375ab076964e72061dc99d.form = restoHotelWinners7399b57e7f375ab076964e72061dc99dForm

/**
* Multiple routes resolve to \App\Http\Controllers\StageController::restoHotelWinners, so this export is a
* dictionary keyed by URI rather than a callable, with the verbs prefixed where two routes share a URI.
* Call a specific route with `restoHotelWinners['<key>'](...)`, or import the route by name from your
* generated `routes/` directory.
*/
export const restoHotelWinners = {
    '/stage/resto-hotel': restoHotelWinnersf2bc4ea3aeee93bed9b764184bc58167,
    '/stage/resto-hotel-kkpd': restoHotelWinners7399b57e7f375ab076964e72061dc99d,
}

/**
* @see \App\Http\Controllers\StageController::kkpdWinners
* @see app/Http/Controllers/StageController.php:91
* @route '/stage/kkpd'
*/
export const kkpdWinners = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: kkpdWinners.url(options),
    method: 'get',
})

kkpdWinners.definition = {
    methods: ["get","head"],
    url: '/stage/kkpd',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\StageController::kkpdWinners
* @see app/Http/Controllers/StageController.php:91
* @route '/stage/kkpd'
*/
kkpdWinners.url = (options?: RouteQueryOptions) => {
    return kkpdWinners.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\StageController::kkpdWinners
* @see app/Http/Controllers/StageController.php:91
* @route '/stage/kkpd'
*/
kkpdWinners.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: kkpdWinners.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StageController::kkpdWinners
* @see app/Http/Controllers/StageController.php:91
* @route '/stage/kkpd'
*/
kkpdWinners.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: kkpdWinners.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\StageController::kkpdWinners
* @see app/Http/Controllers/StageController.php:91
* @route '/stage/kkpd'
*/
const kkpdWinnersForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: kkpdWinners.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StageController::kkpdWinners
* @see app/Http/Controllers/StageController.php:91
* @route '/stage/kkpd'
*/
kkpdWinnersForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: kkpdWinners.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StageController::kkpdWinners
* @see app/Http/Controllers/StageController.php:91
* @route '/stage/kkpd'
*/
kkpdWinnersForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: kkpdWinners.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

kkpdWinners.form = kkpdWinnersForm

/**
* @see \App\Http\Controllers\StageController::stream
* @see app/Http/Controllers/StageController.php:107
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
* @see app/Http/Controllers/StageController.php:107
* @route '/stage/stream'
*/
stream.url = (options?: RouteQueryOptions) => {
    return stream.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\StageController::stream
* @see app/Http/Controllers/StageController.php:107
* @route '/stage/stream'
*/
stream.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: stream.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StageController::stream
* @see app/Http/Controllers/StageController.php:107
* @route '/stage/stream'
*/
stream.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: stream.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\StageController::stream
* @see app/Http/Controllers/StageController.php:107
* @route '/stage/stream'
*/
const streamForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: stream.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StageController::stream
* @see app/Http/Controllers/StageController.php:107
* @route '/stage/stream'
*/
streamForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: stream.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StageController::stream
* @see app/Http/Controllers/StageController.php:107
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
* @see app/Http/Controllers/StageController.php:170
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
* @see app/Http/Controllers/StageController.php:170
* @route '/stage/poll'
*/
poll.url = (options?: RouteQueryOptions) => {
    return poll.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\StageController::poll
* @see app/Http/Controllers/StageController.php:170
* @route '/stage/poll'
*/
poll.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: poll.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StageController::poll
* @see app/Http/Controllers/StageController.php:170
* @route '/stage/poll'
*/
poll.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: poll.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\StageController::poll
* @see app/Http/Controllers/StageController.php:170
* @route '/stage/poll'
*/
const pollForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: poll.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StageController::poll
* @see app/Http/Controllers/StageController.php:170
* @route '/stage/poll'
*/
pollForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: poll.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StageController::poll
* @see app/Http/Controllers/StageController.php:170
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

/**
* @see \App\Http\Controllers\StageController::sync
* @see app/Http/Controllers/StageController.php:189
* @route '/stage/sync'
*/
export const sync = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: sync.url(options),
    method: 'post',
})

sync.definition = {
    methods: ["post"],
    url: '/stage/sync',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\StageController::sync
* @see app/Http/Controllers/StageController.php:189
* @route '/stage/sync'
*/
sync.url = (options?: RouteQueryOptions) => {
    return sync.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\StageController::sync
* @see app/Http/Controllers/StageController.php:189
* @route '/stage/sync'
*/
sync.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: sync.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\StageController::sync
* @see app/Http/Controllers/StageController.php:189
* @route '/stage/sync'
*/
const syncForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: sync.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\StageController::sync
* @see app/Http/Controllers/StageController.php:189
* @route '/stage/sync'
*/
syncForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: sync.url(options),
    method: 'post',
})

sync.form = syncForm

/**
* @see \App\Http\Controllers\StageController::draw
* @see app/Http/Controllers/StageController.php:215
* @route '/stage/draw'
*/
export const draw = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: draw.url(options),
    method: 'post',
})

draw.definition = {
    methods: ["post"],
    url: '/stage/draw',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\StageController::draw
* @see app/Http/Controllers/StageController.php:215
* @route '/stage/draw'
*/
draw.url = (options?: RouteQueryOptions) => {
    return draw.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\StageController::draw
* @see app/Http/Controllers/StageController.php:215
* @route '/stage/draw'
*/
draw.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: draw.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\StageController::draw
* @see app/Http/Controllers/StageController.php:215
* @route '/stage/draw'
*/
const drawForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: draw.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\StageController::draw
* @see app/Http/Controllers/StageController.php:215
* @route '/stage/draw'
*/
drawForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: draw.url(options),
    method: 'post',
})

draw.form = drawForm

/**
* @see \App\Http\Controllers\StageController::confirm
* @see app/Http/Controllers/StageController.php:239
* @route '/stage/confirm'
*/
export const confirm = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: confirm.url(options),
    method: 'post',
})

confirm.definition = {
    methods: ["post"],
    url: '/stage/confirm',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\StageController::confirm
* @see app/Http/Controllers/StageController.php:239
* @route '/stage/confirm'
*/
confirm.url = (options?: RouteQueryOptions) => {
    return confirm.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\StageController::confirm
* @see app/Http/Controllers/StageController.php:239
* @route '/stage/confirm'
*/
confirm.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: confirm.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\StageController::confirm
* @see app/Http/Controllers/StageController.php:239
* @route '/stage/confirm'
*/
const confirmForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: confirm.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\StageController::confirm
* @see app/Http/Controllers/StageController.php:239
* @route '/stage/confirm'
*/
confirmForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: confirm.url(options),
    method: 'post',
})

confirm.form = confirmForm

const StageController = { index, winners, restoWinners, hotelWinners, restoHotelWinners, kkpdWinners, stream, poll, sync, draw, confirm }

export default StageController