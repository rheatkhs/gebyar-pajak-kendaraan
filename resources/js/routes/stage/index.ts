import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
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
* @see \App\Http\Controllers\StageController::resto
* @see app/Http/Controllers/StageController.php:58
* @route '/stage/resto'
*/
export const resto = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: resto.url(options),
    method: 'get',
})

resto.definition = {
    methods: ["get","head"],
    url: '/stage/resto',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\StageController::resto
* @see app/Http/Controllers/StageController.php:58
* @route '/stage/resto'
*/
resto.url = (options?: RouteQueryOptions) => {
    return resto.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\StageController::resto
* @see app/Http/Controllers/StageController.php:58
* @route '/stage/resto'
*/
resto.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: resto.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StageController::resto
* @see app/Http/Controllers/StageController.php:58
* @route '/stage/resto'
*/
resto.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: resto.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\StageController::resto
* @see app/Http/Controllers/StageController.php:58
* @route '/stage/resto'
*/
const restoForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: resto.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StageController::resto
* @see app/Http/Controllers/StageController.php:58
* @route '/stage/resto'
*/
restoForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: resto.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StageController::resto
* @see app/Http/Controllers/StageController.php:58
* @route '/stage/resto'
*/
restoForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: resto.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

resto.form = restoForm

/**
* @see \App\Http\Controllers\StageController::hotel
* @see app/Http/Controllers/StageController.php:68
* @route '/stage/hotel'
*/
export const hotel = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: hotel.url(options),
    method: 'get',
})

hotel.definition = {
    methods: ["get","head"],
    url: '/stage/hotel',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\StageController::hotel
* @see app/Http/Controllers/StageController.php:68
* @route '/stage/hotel'
*/
hotel.url = (options?: RouteQueryOptions) => {
    return hotel.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\StageController::hotel
* @see app/Http/Controllers/StageController.php:68
* @route '/stage/hotel'
*/
hotel.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: hotel.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StageController::hotel
* @see app/Http/Controllers/StageController.php:68
* @route '/stage/hotel'
*/
hotel.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: hotel.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\StageController::hotel
* @see app/Http/Controllers/StageController.php:68
* @route '/stage/hotel'
*/
const hotelForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: hotel.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StageController::hotel
* @see app/Http/Controllers/StageController.php:68
* @route '/stage/hotel'
*/
hotelForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: hotel.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StageController::hotel
* @see app/Http/Controllers/StageController.php:68
* @route '/stage/hotel'
*/
hotelForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: hotel.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

hotel.form = hotelForm

/**
* @see \App\Http\Controllers\StageController::restoHotel
* @see app/Http/Controllers/StageController.php:78
* @route '/stage/resto-hotel'
*/
export const restoHotel = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: restoHotel.url(options),
    method: 'get',
})

restoHotel.definition = {
    methods: ["get","head"],
    url: '/stage/resto-hotel',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\StageController::restoHotel
* @see app/Http/Controllers/StageController.php:78
* @route '/stage/resto-hotel'
*/
restoHotel.url = (options?: RouteQueryOptions) => {
    return restoHotel.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\StageController::restoHotel
* @see app/Http/Controllers/StageController.php:78
* @route '/stage/resto-hotel'
*/
restoHotel.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: restoHotel.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StageController::restoHotel
* @see app/Http/Controllers/StageController.php:78
* @route '/stage/resto-hotel'
*/
restoHotel.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: restoHotel.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\StageController::restoHotel
* @see app/Http/Controllers/StageController.php:78
* @route '/stage/resto-hotel'
*/
const restoHotelForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: restoHotel.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StageController::restoHotel
* @see app/Http/Controllers/StageController.php:78
* @route '/stage/resto-hotel'
*/
restoHotelForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: restoHotel.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StageController::restoHotel
* @see app/Http/Controllers/StageController.php:78
* @route '/stage/resto-hotel'
*/
restoHotelForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: restoHotel.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

restoHotel.form = restoHotelForm

/**
* @see \App\Http\Controllers\StageController::kkpd
* @see app/Http/Controllers/StageController.php:88
* @route '/stage/kkpd'
*/
export const kkpd = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: kkpd.url(options),
    method: 'get',
})

kkpd.definition = {
    methods: ["get","head"],
    url: '/stage/kkpd',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\StageController::kkpd
* @see app/Http/Controllers/StageController.php:88
* @route '/stage/kkpd'
*/
kkpd.url = (options?: RouteQueryOptions) => {
    return kkpd.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\StageController::kkpd
* @see app/Http/Controllers/StageController.php:88
* @route '/stage/kkpd'
*/
kkpd.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: kkpd.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StageController::kkpd
* @see app/Http/Controllers/StageController.php:88
* @route '/stage/kkpd'
*/
kkpd.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: kkpd.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\StageController::kkpd
* @see app/Http/Controllers/StageController.php:88
* @route '/stage/kkpd'
*/
const kkpdForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: kkpd.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StageController::kkpd
* @see app/Http/Controllers/StageController.php:88
* @route '/stage/kkpd'
*/
kkpdForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: kkpd.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StageController::kkpd
* @see app/Http/Controllers/StageController.php:88
* @route '/stage/kkpd'
*/
kkpdForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: kkpd.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

kkpd.form = kkpdForm

/**
* @see \App\Http\Controllers\StageController::regionalWinners
* @see app/Http/Controllers/StageController.php:78
* @route '/stage/resto-hotel-kkpd'
*/
export const regionalWinners = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: regionalWinners.url(options),
    method: 'get',
})

regionalWinners.definition = {
    methods: ["get","head"],
    url: '/stage/resto-hotel-kkpd',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\StageController::regionalWinners
* @see app/Http/Controllers/StageController.php:78
* @route '/stage/resto-hotel-kkpd'
*/
regionalWinners.url = (options?: RouteQueryOptions) => {
    return regionalWinners.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\StageController::regionalWinners
* @see app/Http/Controllers/StageController.php:78
* @route '/stage/resto-hotel-kkpd'
*/
regionalWinners.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: regionalWinners.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StageController::regionalWinners
* @see app/Http/Controllers/StageController.php:78
* @route '/stage/resto-hotel-kkpd'
*/
regionalWinners.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: regionalWinners.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\StageController::regionalWinners
* @see app/Http/Controllers/StageController.php:78
* @route '/stage/resto-hotel-kkpd'
*/
const regionalWinnersForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: regionalWinners.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StageController::regionalWinners
* @see app/Http/Controllers/StageController.php:78
* @route '/stage/resto-hotel-kkpd'
*/
regionalWinnersForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: regionalWinners.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StageController::regionalWinners
* @see app/Http/Controllers/StageController.php:78
* @route '/stage/resto-hotel-kkpd'
*/
regionalWinnersForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: regionalWinners.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

regionalWinners.form = regionalWinnersForm

/**
* @see \App\Http\Controllers\StageController::stream
* @see app/Http/Controllers/StageController.php:104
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
* @see app/Http/Controllers/StageController.php:104
* @route '/stage/stream'
*/
stream.url = (options?: RouteQueryOptions) => {
    return stream.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\StageController::stream
* @see app/Http/Controllers/StageController.php:104
* @route '/stage/stream'
*/
stream.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: stream.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StageController::stream
* @see app/Http/Controllers/StageController.php:104
* @route '/stage/stream'
*/
stream.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: stream.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\StageController::stream
* @see app/Http/Controllers/StageController.php:104
* @route '/stage/stream'
*/
const streamForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: stream.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StageController::stream
* @see app/Http/Controllers/StageController.php:104
* @route '/stage/stream'
*/
streamForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: stream.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StageController::stream
* @see app/Http/Controllers/StageController.php:104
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
* @see app/Http/Controllers/StageController.php:167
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
* @see app/Http/Controllers/StageController.php:167
* @route '/stage/poll'
*/
poll.url = (options?: RouteQueryOptions) => {
    return poll.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\StageController::poll
* @see app/Http/Controllers/StageController.php:167
* @route '/stage/poll'
*/
poll.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: poll.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StageController::poll
* @see app/Http/Controllers/StageController.php:167
* @route '/stage/poll'
*/
poll.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: poll.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\StageController::poll
* @see app/Http/Controllers/StageController.php:167
* @route '/stage/poll'
*/
const pollForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: poll.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StageController::poll
* @see app/Http/Controllers/StageController.php:167
* @route '/stage/poll'
*/
pollForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: poll.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StageController::poll
* @see app/Http/Controllers/StageController.php:167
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
* @see app/Http/Controllers/StageController.php:186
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
* @see app/Http/Controllers/StageController.php:186
* @route '/stage/sync'
*/
sync.url = (options?: RouteQueryOptions) => {
    return sync.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\StageController::sync
* @see app/Http/Controllers/StageController.php:186
* @route '/stage/sync'
*/
sync.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: sync.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\StageController::sync
* @see app/Http/Controllers/StageController.php:186
* @route '/stage/sync'
*/
const syncForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: sync.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\StageController::sync
* @see app/Http/Controllers/StageController.php:186
* @route '/stage/sync'
*/
syncForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: sync.url(options),
    method: 'post',
})

sync.form = syncForm

/**
* @see \App\Http\Controllers\StageController::draw
* @see app/Http/Controllers/StageController.php:212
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
* @see app/Http/Controllers/StageController.php:212
* @route '/stage/draw'
*/
draw.url = (options?: RouteQueryOptions) => {
    return draw.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\StageController::draw
* @see app/Http/Controllers/StageController.php:212
* @route '/stage/draw'
*/
draw.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: draw.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\StageController::draw
* @see app/Http/Controllers/StageController.php:212
* @route '/stage/draw'
*/
const drawForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: draw.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\StageController::draw
* @see app/Http/Controllers/StageController.php:212
* @route '/stage/draw'
*/
drawForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: draw.url(options),
    method: 'post',
})

draw.form = drawForm

/**
* @see \App\Http\Controllers\StageController::confirm
* @see app/Http/Controllers/StageController.php:236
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
* @see app/Http/Controllers/StageController.php:236
* @route '/stage/confirm'
*/
confirm.url = (options?: RouteQueryOptions) => {
    return confirm.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\StageController::confirm
* @see app/Http/Controllers/StageController.php:236
* @route '/stage/confirm'
*/
confirm.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: confirm.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\StageController::confirm
* @see app/Http/Controllers/StageController.php:236
* @route '/stage/confirm'
*/
const confirmForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: confirm.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\StageController::confirm
* @see app/Http/Controllers/StageController.php:236
* @route '/stage/confirm'
*/
confirmForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: confirm.url(options),
    method: 'post',
})

confirm.form = confirmForm

const stage = {
    winners: Object.assign(winners, winners),
    resto: Object.assign(resto, resto),
    hotel: Object.assign(hotel, hotel),
    restoHotel: Object.assign(restoHotel, restoHotel),
    kkpd: Object.assign(kkpd, kkpd),
    regionalWinners: Object.assign(regionalWinners, regionalWinners),
    stream: Object.assign(stream, stream),
    poll: Object.assign(poll, poll),
    sync: Object.assign(sync, sync),
    draw: Object.assign(draw, draw),
    confirm: Object.assign(confirm, confirm),
}

export default stage