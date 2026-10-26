import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \Laravilt\Panel\Http\Controllers\InvitationController::accept
 * @see vendor/laravilt/panel/src/Http/Controllers/InvitationController.php:15
 * @route '/invitation/{team}/{user}/{panel}/accept'
 */
export const accept = (args: { team: string | number, user: string | number, panel: string | number } | [team: string | number, user: string | number, panel: string | number ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: accept.url(args, options),
    method: 'get',
})

accept.definition = {
    methods: ["get","head"],
    url: '/invitation/{team}/{user}/{panel}/accept',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Laravilt\Panel\Http\Controllers\InvitationController::accept
 * @see vendor/laravilt/panel/src/Http/Controllers/InvitationController.php:15
 * @route '/invitation/{team}/{user}/{panel}/accept'
 */
accept.url = (args: { team: string | number, user: string | number, panel: string | number } | [team: string | number, user: string | number, panel: string | number ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
                    team: args[0],
                    user: args[1],
                    panel: args[2],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        team: args.team,
                                user: args.user,
                                panel: args.panel,
                }

    return accept.definition.url
            .replace('{team}', parsedArgs.team.toString())
            .replace('{user}', parsedArgs.user.toString())
            .replace('{panel}', parsedArgs.panel.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Laravilt\Panel\Http\Controllers\InvitationController::accept
 * @see vendor/laravilt/panel/src/Http/Controllers/InvitationController.php:15
 * @route '/invitation/{team}/{user}/{panel}/accept'
 */
accept.get = (args: { team: string | number, user: string | number, panel: string | number } | [team: string | number, user: string | number, panel: string | number ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: accept.url(args, options),
    method: 'get',
})
/**
* @see \Laravilt\Panel\Http\Controllers\InvitationController::accept
 * @see vendor/laravilt/panel/src/Http/Controllers/InvitationController.php:15
 * @route '/invitation/{team}/{user}/{panel}/accept'
 */
accept.head = (args: { team: string | number, user: string | number, panel: string | number } | [team: string | number, user: string | number, panel: string | number ], options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: accept.url(args, options),
    method: 'head',
})

    /**
* @see \Laravilt\Panel\Http\Controllers\InvitationController::accept
 * @see vendor/laravilt/panel/src/Http/Controllers/InvitationController.php:15
 * @route '/invitation/{team}/{user}/{panel}/accept'
 */
    const acceptForm = (args: { team: string | number, user: string | number, panel: string | number } | [team: string | number, user: string | number, panel: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: accept.url(args, options),
        method: 'get',
    })

            /**
* @see \Laravilt\Panel\Http\Controllers\InvitationController::accept
 * @see vendor/laravilt/panel/src/Http/Controllers/InvitationController.php:15
 * @route '/invitation/{team}/{user}/{panel}/accept'
 */
        acceptForm.get = (args: { team: string | number, user: string | number, panel: string | number } | [team: string | number, user: string | number, panel: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: accept.url(args, options),
            method: 'get',
        })
            /**
* @see \Laravilt\Panel\Http\Controllers\InvitationController::accept
 * @see vendor/laravilt/panel/src/Http/Controllers/InvitationController.php:15
 * @route '/invitation/{team}/{user}/{panel}/accept'
 */
        acceptForm.head = (args: { team: string | number, user: string | number, panel: string | number } | [team: string | number, user: string | number, panel: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: accept.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    accept.form = acceptForm
/**
* @see \Laravilt\Panel\Http\Controllers\InvitationController::decline
 * @see vendor/laravilt/panel/src/Http/Controllers/InvitationController.php:77
 * @route '/invitation/{team}/{user}/{panel}/decline'
 */
export const decline = (args: { team: string | number, user: string | number, panel: string | number } | [team: string | number, user: string | number, panel: string | number ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: decline.url(args, options),
    method: 'get',
})

decline.definition = {
    methods: ["get","head"],
    url: '/invitation/{team}/{user}/{panel}/decline',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Laravilt\Panel\Http\Controllers\InvitationController::decline
 * @see vendor/laravilt/panel/src/Http/Controllers/InvitationController.php:77
 * @route '/invitation/{team}/{user}/{panel}/decline'
 */
decline.url = (args: { team: string | number, user: string | number, panel: string | number } | [team: string | number, user: string | number, panel: string | number ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
                    team: args[0],
                    user: args[1],
                    panel: args[2],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        team: args.team,
                                user: args.user,
                                panel: args.panel,
                }

    return decline.definition.url
            .replace('{team}', parsedArgs.team.toString())
            .replace('{user}', parsedArgs.user.toString())
            .replace('{panel}', parsedArgs.panel.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Laravilt\Panel\Http\Controllers\InvitationController::decline
 * @see vendor/laravilt/panel/src/Http/Controllers/InvitationController.php:77
 * @route '/invitation/{team}/{user}/{panel}/decline'
 */
decline.get = (args: { team: string | number, user: string | number, panel: string | number } | [team: string | number, user: string | number, panel: string | number ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: decline.url(args, options),
    method: 'get',
})
/**
* @see \Laravilt\Panel\Http\Controllers\InvitationController::decline
 * @see vendor/laravilt/panel/src/Http/Controllers/InvitationController.php:77
 * @route '/invitation/{team}/{user}/{panel}/decline'
 */
decline.head = (args: { team: string | number, user: string | number, panel: string | number } | [team: string | number, user: string | number, panel: string | number ], options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: decline.url(args, options),
    method: 'head',
})

    /**
* @see \Laravilt\Panel\Http\Controllers\InvitationController::decline
 * @see vendor/laravilt/panel/src/Http/Controllers/InvitationController.php:77
 * @route '/invitation/{team}/{user}/{panel}/decline'
 */
    const declineForm = (args: { team: string | number, user: string | number, panel: string | number } | [team: string | number, user: string | number, panel: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: decline.url(args, options),
        method: 'get',
    })

            /**
* @see \Laravilt\Panel\Http\Controllers\InvitationController::decline
 * @see vendor/laravilt/panel/src/Http/Controllers/InvitationController.php:77
 * @route '/invitation/{team}/{user}/{panel}/decline'
 */
        declineForm.get = (args: { team: string | number, user: string | number, panel: string | number } | [team: string | number, user: string | number, panel: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: decline.url(args, options),
            method: 'get',
        })
            /**
* @see \Laravilt\Panel\Http\Controllers\InvitationController::decline
 * @see vendor/laravilt/panel/src/Http/Controllers/InvitationController.php:77
 * @route '/invitation/{team}/{user}/{panel}/decline'
 */
        declineForm.head = (args: { team: string | number, user: string | number, panel: string | number } | [team: string | number, user: string | number, panel: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: decline.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    decline.form = declineForm
const invitation = {
    accept: Object.assign(accept, accept),
decline: Object.assign(decline, decline),
}

export default invitation