import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
import importMethod7367d2 from './import'
import prize from './prize'
import winner from './winner'
import winners from './winners'
/**
* @see \App\Http\Controllers\OperatorController::draw
* @see app/Http/Controllers/OperatorController.php:58
* @route '/operator/draw'
*/
export const draw = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: draw.url(options),
    method: 'post',
})

draw.definition = {
    methods: ["post"],
    url: '/operator/draw',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\OperatorController::draw
* @see app/Http/Controllers/OperatorController.php:58
* @route '/operator/draw'
*/
draw.url = (options?: RouteQueryOptions) => {
    return draw.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\OperatorController::draw
* @see app/Http/Controllers/OperatorController.php:58
* @route '/operator/draw'
*/
draw.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: draw.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\OperatorController::draw
* @see app/Http/Controllers/OperatorController.php:58
* @route '/operator/draw'
*/
const drawForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: draw.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\OperatorController::draw
* @see app/Http/Controllers/OperatorController.php:58
* @route '/operator/draw'
*/
drawForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: draw.url(options),
    method: 'post',
})

draw.form = drawForm

/**
* @see \App\Http\Controllers\OperatorController::confirm
* @see app/Http/Controllers/OperatorController.php:82
* @route '/operator/confirm'
*/
export const confirm = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: confirm.url(options),
    method: 'post',
})

confirm.definition = {
    methods: ["post"],
    url: '/operator/confirm',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\OperatorController::confirm
* @see app/Http/Controllers/OperatorController.php:82
* @route '/operator/confirm'
*/
confirm.url = (options?: RouteQueryOptions) => {
    return confirm.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\OperatorController::confirm
* @see app/Http/Controllers/OperatorController.php:82
* @route '/operator/confirm'
*/
confirm.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: confirm.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\OperatorController::confirm
* @see app/Http/Controllers/OperatorController.php:82
* @route '/operator/confirm'
*/
const confirmForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: confirm.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\OperatorController::confirm
* @see app/Http/Controllers/OperatorController.php:82
* @route '/operator/confirm'
*/
confirmForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: confirm.url(options),
    method: 'post',
})

confirm.form = confirmForm

/**
* @see \App\Http\Controllers\OperatorController::cancel
* @see app/Http/Controllers/OperatorController.php:118
* @route '/operator/cancel/{winner}'
*/
export const cancel = (args: { winner: number | { id: number } } | [winner: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: cancel.url(args, options),
    method: 'post',
})

cancel.definition = {
    methods: ["post"],
    url: '/operator/cancel/{winner}',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\OperatorController::cancel
* @see app/Http/Controllers/OperatorController.php:118
* @route '/operator/cancel/{winner}'
*/
cancel.url = (args: { winner: number | { id: number } } | [winner: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { winner: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { winner: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            winner: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        winner: typeof args.winner === 'object'
        ? args.winner.id
        : args.winner,
    }

    return cancel.definition.url
            .replace('{winner}', parsedArgs.winner.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\OperatorController::cancel
* @see app/Http/Controllers/OperatorController.php:118
* @route '/operator/cancel/{winner}'
*/
cancel.post = (args: { winner: number | { id: number } } | [winner: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: cancel.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\OperatorController::cancel
* @see app/Http/Controllers/OperatorController.php:118
* @route '/operator/cancel/{winner}'
*/
const cancelForm = (args: { winner: number | { id: number } } | [winner: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: cancel.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\OperatorController::cancel
* @see app/Http/Controllers/OperatorController.php:118
* @route '/operator/cancel/{winner}'
*/
cancelForm.post = (args: { winner: number | { id: number } } | [winner: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: cancel.url(args, options),
    method: 'post',
})

cancel.form = cancelForm

/**
* @see \App\Http\Controllers\OperatorController::importMethod
* @see app/Http/Controllers/OperatorController.php:143
* @route '/operator/import'
*/
export const importMethod = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: importMethod.url(options),
    method: 'post',
})

importMethod.definition = {
    methods: ["post"],
    url: '/operator/import',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\OperatorController::importMethod
* @see app/Http/Controllers/OperatorController.php:143
* @route '/operator/import'
*/
importMethod.url = (options?: RouteQueryOptions) => {
    return importMethod.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\OperatorController::importMethod
* @see app/Http/Controllers/OperatorController.php:143
* @route '/operator/import'
*/
importMethod.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: importMethod.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\OperatorController::importMethod
* @see app/Http/Controllers/OperatorController.php:143
* @route '/operator/import'
*/
const importMethodForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: importMethod.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\OperatorController::importMethod
* @see app/Http/Controllers/OperatorController.php:143
* @route '/operator/import'
*/
importMethodForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: importMethod.url(options),
    method: 'post',
})

importMethod.form = importMethodForm

/**
* @see \App\Http\Controllers\OperatorController::resetWinners
* @see app/Http/Controllers/OperatorController.php:282
* @route '/operator/reset-winners'
*/
export const resetWinners = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: resetWinners.url(options),
    method: 'post',
})

resetWinners.definition = {
    methods: ["post"],
    url: '/operator/reset-winners',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\OperatorController::resetWinners
* @see app/Http/Controllers/OperatorController.php:282
* @route '/operator/reset-winners'
*/
resetWinners.url = (options?: RouteQueryOptions) => {
    return resetWinners.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\OperatorController::resetWinners
* @see app/Http/Controllers/OperatorController.php:282
* @route '/operator/reset-winners'
*/
resetWinners.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: resetWinners.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\OperatorController::resetWinners
* @see app/Http/Controllers/OperatorController.php:282
* @route '/operator/reset-winners'
*/
const resetWinnersForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: resetWinners.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\OperatorController::resetWinners
* @see app/Http/Controllers/OperatorController.php:282
* @route '/operator/reset-winners'
*/
resetWinnersForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: resetWinners.url(options),
    method: 'post',
})

resetWinners.form = resetWinnersForm

/**
* @see \App\Http\Controllers\OperatorController::sync
* @see app/Http/Controllers/OperatorController.php:312
* @route '/operator/sync'
*/
export const sync = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: sync.url(options),
    method: 'post',
})

sync.definition = {
    methods: ["post"],
    url: '/operator/sync',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\OperatorController::sync
* @see app/Http/Controllers/OperatorController.php:312
* @route '/operator/sync'
*/
sync.url = (options?: RouteQueryOptions) => {
    return sync.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\OperatorController::sync
* @see app/Http/Controllers/OperatorController.php:312
* @route '/operator/sync'
*/
sync.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: sync.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\OperatorController::sync
* @see app/Http/Controllers/OperatorController.php:312
* @route '/operator/sync'
*/
const syncForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: sync.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\OperatorController::sync
* @see app/Http/Controllers/OperatorController.php:312
* @route '/operator/sync'
*/
syncForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: sync.url(options),
    method: 'post',
})

sync.form = syncForm

const operator = {
    draw: Object.assign(draw, draw),
    confirm: Object.assign(confirm, confirm),
    cancel: Object.assign(cancel, cancel),
    import: Object.assign(importMethod, importMethod7367d2),
    prize: Object.assign(prize, prize),
    resetWinners: Object.assign(resetWinners, resetWinners),
    sync: Object.assign(sync, sync),
    winner: Object.assign(winner, winner),
    winners: Object.assign(winners, winners),
}

export default operator