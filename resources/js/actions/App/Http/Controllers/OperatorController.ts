import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\OperatorController::draw
 * @see app/Http/Controllers/OperatorController.php:56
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
 * @see app/Http/Controllers/OperatorController.php:56
 * @route '/operator/draw'
 */
draw.url = (options?: RouteQueryOptions) => {
    return draw.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\OperatorController::draw
 * @see app/Http/Controllers/OperatorController.php:56
 * @route '/operator/draw'
 */
draw.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: draw.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\OperatorController::draw
 * @see app/Http/Controllers/OperatorController.php:56
 * @route '/operator/draw'
 */
    const drawForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: draw.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\OperatorController::draw
 * @see app/Http/Controllers/OperatorController.php:56
 * @route '/operator/draw'
 */
        drawForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: draw.url(options),
            method: 'post',
        })
    
    draw.form = drawForm
/**
* @see \App\Http\Controllers\OperatorController::confirm
 * @see app/Http/Controllers/OperatorController.php:80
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
 * @see app/Http/Controllers/OperatorController.php:80
 * @route '/operator/confirm'
 */
confirm.url = (options?: RouteQueryOptions) => {
    return confirm.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\OperatorController::confirm
 * @see app/Http/Controllers/OperatorController.php:80
 * @route '/operator/confirm'
 */
confirm.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: confirm.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\OperatorController::confirm
 * @see app/Http/Controllers/OperatorController.php:80
 * @route '/operator/confirm'
 */
    const confirmForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: confirm.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\OperatorController::confirm
 * @see app/Http/Controllers/OperatorController.php:80
 * @route '/operator/confirm'
 */
        confirmForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: confirm.url(options),
            method: 'post',
        })
    
    confirm.form = confirmForm
/**
* @see \App\Http\Controllers\OperatorController::cancelWinner
 * @see app/Http/Controllers/OperatorController.php:113
 * @route '/operator/cancel/{winner}'
 */
export const cancelWinner = (args: { winner: number | { id: number } } | [winner: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: cancelWinner.url(args, options),
    method: 'post',
})

cancelWinner.definition = {
    methods: ["post"],
    url: '/operator/cancel/{winner}',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\OperatorController::cancelWinner
 * @see app/Http/Controllers/OperatorController.php:113
 * @route '/operator/cancel/{winner}'
 */
cancelWinner.url = (args: { winner: number | { id: number } } | [winner: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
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

    return cancelWinner.definition.url
            .replace('{winner}', parsedArgs.winner.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\OperatorController::cancelWinner
 * @see app/Http/Controllers/OperatorController.php:113
 * @route '/operator/cancel/{winner}'
 */
cancelWinner.post = (args: { winner: number | { id: number } } | [winner: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: cancelWinner.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\OperatorController::cancelWinner
 * @see app/Http/Controllers/OperatorController.php:113
 * @route '/operator/cancel/{winner}'
 */
    const cancelWinnerForm = (args: { winner: number | { id: number } } | [winner: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: cancelWinner.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\OperatorController::cancelWinner
 * @see app/Http/Controllers/OperatorController.php:113
 * @route '/operator/cancel/{winner}'
 */
        cancelWinnerForm.post = (args: { winner: number | { id: number } } | [winner: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: cancelWinner.url(args, options),
            method: 'post',
        })
    
    cancelWinner.form = cancelWinnerForm
/**
* @see \App\Http\Controllers\OperatorController::importMethod
 * @see app/Http/Controllers/OperatorController.php:138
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
 * @see app/Http/Controllers/OperatorController.php:138
 * @route '/operator/import'
 */
importMethod.url = (options?: RouteQueryOptions) => {
    return importMethod.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\OperatorController::importMethod
 * @see app/Http/Controllers/OperatorController.php:138
 * @route '/operator/import'
 */
importMethod.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: importMethod.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\OperatorController::importMethod
 * @see app/Http/Controllers/OperatorController.php:138
 * @route '/operator/import'
 */
    const importMethodForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: importMethod.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\OperatorController::importMethod
 * @see app/Http/Controllers/OperatorController.php:138
 * @route '/operator/import'
 */
        importMethodForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: importMethod.url(options),
            method: 'post',
        })
    
    importMethod.form = importMethodForm
/**
* @see \App\Http\Controllers\OperatorController::previewImport
 * @see app/Http/Controllers/OperatorController.php:180
 * @route '/operator/import/preview'
 */
export const previewImport = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: previewImport.url(options),
    method: 'post',
})

previewImport.definition = {
    methods: ["post"],
    url: '/operator/import/preview',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\OperatorController::previewImport
 * @see app/Http/Controllers/OperatorController.php:180
 * @route '/operator/import/preview'
 */
previewImport.url = (options?: RouteQueryOptions) => {
    return previewImport.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\OperatorController::previewImport
 * @see app/Http/Controllers/OperatorController.php:180
 * @route '/operator/import/preview'
 */
previewImport.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: previewImport.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\OperatorController::previewImport
 * @see app/Http/Controllers/OperatorController.php:180
 * @route '/operator/import/preview'
 */
    const previewImportForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: previewImport.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\OperatorController::previewImport
 * @see app/Http/Controllers/OperatorController.php:180
 * @route '/operator/import/preview'
 */
        previewImportForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: previewImport.url(options),
            method: 'post',
        })
    
    previewImport.form = previewImportForm
/**
* @see \App\Http\Controllers\OperatorController::importBatch
 * @see app/Http/Controllers/OperatorController.php:211
 * @route '/operator/import/batch'
 */
export const importBatch = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: importBatch.url(options),
    method: 'post',
})

importBatch.definition = {
    methods: ["post"],
    url: '/operator/import/batch',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\OperatorController::importBatch
 * @see app/Http/Controllers/OperatorController.php:211
 * @route '/operator/import/batch'
 */
importBatch.url = (options?: RouteQueryOptions) => {
    return importBatch.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\OperatorController::importBatch
 * @see app/Http/Controllers/OperatorController.php:211
 * @route '/operator/import/batch'
 */
importBatch.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: importBatch.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\OperatorController::importBatch
 * @see app/Http/Controllers/OperatorController.php:211
 * @route '/operator/import/batch'
 */
    const importBatchForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: importBatch.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\OperatorController::importBatch
 * @see app/Http/Controllers/OperatorController.php:211
 * @route '/operator/import/batch'
 */
        importBatchForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: importBatch.url(options),
            method: 'post',
        })
    
    importBatch.form = importBatchForm
/**
* @see \App\Http\Controllers\OperatorController::updatePrize
 * @see app/Http/Controllers/OperatorController.php:245
 * @route '/operator/prizes/{prize}'
 */
export const updatePrize = (args: { prize: number | { id: number } } | [prize: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: updatePrize.url(args, options),
    method: 'patch',
})

updatePrize.definition = {
    methods: ["patch"],
    url: '/operator/prizes/{prize}',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\OperatorController::updatePrize
 * @see app/Http/Controllers/OperatorController.php:245
 * @route '/operator/prizes/{prize}'
 */
updatePrize.url = (args: { prize: number | { id: number } } | [prize: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { prize: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { prize: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    prize: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        prize: typeof args.prize === 'object'
                ? args.prize.id
                : args.prize,
                }

    return updatePrize.definition.url
            .replace('{prize}', parsedArgs.prize.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\OperatorController::updatePrize
 * @see app/Http/Controllers/OperatorController.php:245
 * @route '/operator/prizes/{prize}'
 */
updatePrize.patch = (args: { prize: number | { id: number } } | [prize: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: updatePrize.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\OperatorController::updatePrize
 * @see app/Http/Controllers/OperatorController.php:245
 * @route '/operator/prizes/{prize}'
 */
    const updatePrizeForm = (args: { prize: number | { id: number } } | [prize: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: updatePrize.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\OperatorController::updatePrize
 * @see app/Http/Controllers/OperatorController.php:245
 * @route '/operator/prizes/{prize}'
 */
        updatePrizeForm.patch = (args: { prize: number | { id: number } } | [prize: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: updatePrize.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PATCH',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    updatePrize.form = updatePrizeForm
/**
* @see \App\Http\Controllers\OperatorController::resetWinners
 * @see app/Http/Controllers/OperatorController.php:277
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
 * @see app/Http/Controllers/OperatorController.php:277
 * @route '/operator/reset-winners'
 */
resetWinners.url = (options?: RouteQueryOptions) => {
    return resetWinners.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\OperatorController::resetWinners
 * @see app/Http/Controllers/OperatorController.php:277
 * @route '/operator/reset-winners'
 */
resetWinners.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: resetWinners.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\OperatorController::resetWinners
 * @see app/Http/Controllers/OperatorController.php:277
 * @route '/operator/reset-winners'
 */
    const resetWinnersForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: resetWinners.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\OperatorController::resetWinners
 * @see app/Http/Controllers/OperatorController.php:277
 * @route '/operator/reset-winners'
 */
        resetWinnersForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: resetWinners.url(options),
            method: 'post',
        })
    
    resetWinners.form = resetWinnersForm
/**
* @see \App\Http\Controllers\OperatorController::printBast
 * @see app/Http/Controllers/OperatorController.php:307
 * @route '/operator/winners/{winner}/bast'
 */
export const printBast = (args: { winner: number | { id: number } } | [winner: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: printBast.url(args, options),
    method: 'get',
})

printBast.definition = {
    methods: ["get","head"],
    url: '/operator/winners/{winner}/bast',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\OperatorController::printBast
 * @see app/Http/Controllers/OperatorController.php:307
 * @route '/operator/winners/{winner}/bast'
 */
printBast.url = (args: { winner: number | { id: number } } | [winner: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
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

    return printBast.definition.url
            .replace('{winner}', parsedArgs.winner.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\OperatorController::printBast
 * @see app/Http/Controllers/OperatorController.php:307
 * @route '/operator/winners/{winner}/bast'
 */
printBast.get = (args: { winner: number | { id: number } } | [winner: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: printBast.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\OperatorController::printBast
 * @see app/Http/Controllers/OperatorController.php:307
 * @route '/operator/winners/{winner}/bast'
 */
printBast.head = (args: { winner: number | { id: number } } | [winner: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: printBast.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\OperatorController::printBast
 * @see app/Http/Controllers/OperatorController.php:307
 * @route '/operator/winners/{winner}/bast'
 */
    const printBastForm = (args: { winner: number | { id: number } } | [winner: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: printBast.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\OperatorController::printBast
 * @see app/Http/Controllers/OperatorController.php:307
 * @route '/operator/winners/{winner}/bast'
 */
        printBastForm.get = (args: { winner: number | { id: number } } | [winner: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: printBast.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\OperatorController::printBast
 * @see app/Http/Controllers/OperatorController.php:307
 * @route '/operator/winners/{winner}/bast'
 */
        printBastForm.head = (args: { winner: number | { id: number } } | [winner: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: printBast.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    printBast.form = printBastForm
/**
* @see \App\Http\Controllers\OperatorController::printGlobalBast
 * @see app/Http/Controllers/OperatorController.php:325
 * @route '/operator/winners-bast-global'
 */
export const printGlobalBast = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: printGlobalBast.url(options),
    method: 'get',
})

printGlobalBast.definition = {
    methods: ["get","head"],
    url: '/operator/winners-bast-global',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\OperatorController::printGlobalBast
 * @see app/Http/Controllers/OperatorController.php:325
 * @route '/operator/winners-bast-global'
 */
printGlobalBast.url = (options?: RouteQueryOptions) => {
    return printGlobalBast.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\OperatorController::printGlobalBast
 * @see app/Http/Controllers/OperatorController.php:325
 * @route '/operator/winners-bast-global'
 */
printGlobalBast.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: printGlobalBast.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\OperatorController::printGlobalBast
 * @see app/Http/Controllers/OperatorController.php:325
 * @route '/operator/winners-bast-global'
 */
printGlobalBast.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: printGlobalBast.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\OperatorController::printGlobalBast
 * @see app/Http/Controllers/OperatorController.php:325
 * @route '/operator/winners-bast-global'
 */
    const printGlobalBastForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: printGlobalBast.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\OperatorController::printGlobalBast
 * @see app/Http/Controllers/OperatorController.php:325
 * @route '/operator/winners-bast-global'
 */
        printGlobalBastForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: printGlobalBast.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\OperatorController::printGlobalBast
 * @see app/Http/Controllers/OperatorController.php:325
 * @route '/operator/winners-bast-global'
 */
        printGlobalBastForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: printGlobalBast.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    printGlobalBast.form = printGlobalBastForm
const OperatorController = { draw, confirm, cancelWinner, importMethod, previewImport, importBatch, updatePrize, resetWinners, printBast, printGlobalBast, import: importMethod }

export default OperatorController