import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
import challengeF9272e from './challenge'
import recoveryA63da9 from './recovery'
/**
* @see \Laravilt\Auth\Pages\Auth\TwoFactorChallenge::challenge
 * @see vendor/laravilt/auth/src/Pages/Auth/TwoFactorChallenge.php:48
 * @route '/admin/two-factor/challenge'
 */
export const challenge = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: challenge.url(options),
    method: 'get',
})

challenge.definition = {
    methods: ["get","head"],
    url: '/admin/two-factor/challenge',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Laravilt\Auth\Pages\Auth\TwoFactorChallenge::challenge
 * @see vendor/laravilt/auth/src/Pages/Auth/TwoFactorChallenge.php:48
 * @route '/admin/two-factor/challenge'
 */
challenge.url = (options?: RouteQueryOptions) => {
    return challenge.definition.url + queryParams(options)
}

/**
* @see \Laravilt\Auth\Pages\Auth\TwoFactorChallenge::challenge
 * @see vendor/laravilt/auth/src/Pages/Auth/TwoFactorChallenge.php:48
 * @route '/admin/two-factor/challenge'
 */
challenge.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: challenge.url(options),
    method: 'get',
})
/**
* @see \Laravilt\Auth\Pages\Auth\TwoFactorChallenge::challenge
 * @see vendor/laravilt/auth/src/Pages/Auth/TwoFactorChallenge.php:48
 * @route '/admin/two-factor/challenge'
 */
challenge.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: challenge.url(options),
    method: 'head',
})

    /**
* @see \Laravilt\Auth\Pages\Auth\TwoFactorChallenge::challenge
 * @see vendor/laravilt/auth/src/Pages/Auth/TwoFactorChallenge.php:48
 * @route '/admin/two-factor/challenge'
 */
    const challengeForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: challenge.url(options),
        method: 'get',
    })

            /**
* @see \Laravilt\Auth\Pages\Auth\TwoFactorChallenge::challenge
 * @see vendor/laravilt/auth/src/Pages/Auth/TwoFactorChallenge.php:48
 * @route '/admin/two-factor/challenge'
 */
        challengeForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: challenge.url(options),
            method: 'get',
        })
            /**
* @see \Laravilt\Auth\Pages\Auth\TwoFactorChallenge::challenge
 * @see vendor/laravilt/auth/src/Pages/Auth/TwoFactorChallenge.php:48
 * @route '/admin/two-factor/challenge'
 */
        challengeForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: challenge.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    challenge.form = challengeForm
/**
* @see \Laravilt\Auth\Pages\Auth\TwoFactorChallenge::resend
 * @see vendor/laravilt/auth/src/Pages/Auth/TwoFactorChallenge.php:259
 * @route '/admin/two-factor/resend'
 */
export const resend = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: resend.url(options),
    method: 'post',
})

resend.definition = {
    methods: ["post"],
    url: '/admin/two-factor/resend',
} satisfies RouteDefinition<["post"]>

/**
* @see \Laravilt\Auth\Pages\Auth\TwoFactorChallenge::resend
 * @see vendor/laravilt/auth/src/Pages/Auth/TwoFactorChallenge.php:259
 * @route '/admin/two-factor/resend'
 */
resend.url = (options?: RouteQueryOptions) => {
    return resend.definition.url + queryParams(options)
}

/**
* @see \Laravilt\Auth\Pages\Auth\TwoFactorChallenge::resend
 * @see vendor/laravilt/auth/src/Pages/Auth/TwoFactorChallenge.php:259
 * @route '/admin/two-factor/resend'
 */
resend.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: resend.url(options),
    method: 'post',
})

    /**
* @see \Laravilt\Auth\Pages\Auth\TwoFactorChallenge::resend
 * @see vendor/laravilt/auth/src/Pages/Auth/TwoFactorChallenge.php:259
 * @route '/admin/two-factor/resend'
 */
    const resendForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: resend.url(options),
        method: 'post',
    })

            /**
* @see \Laravilt\Auth\Pages\Auth\TwoFactorChallenge::resend
 * @see vendor/laravilt/auth/src/Pages/Auth/TwoFactorChallenge.php:259
 * @route '/admin/two-factor/resend'
 */
        resendForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: resend.url(options),
            method: 'post',
        })
    
    resend.form = resendForm
/**
* @see \Laravilt\Auth\Pages\Auth\TwoFactorRecovery::recovery
 * @see vendor/laravilt/auth/src/Pages/Auth/TwoFactorRecovery.php:403
 * @route '/admin/two-factor/recovery'
 */
export const recovery = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: recovery.url(options),
    method: 'get',
})

recovery.definition = {
    methods: ["get","head"],
    url: '/admin/two-factor/recovery',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Laravilt\Auth\Pages\Auth\TwoFactorRecovery::recovery
 * @see vendor/laravilt/auth/src/Pages/Auth/TwoFactorRecovery.php:403
 * @route '/admin/two-factor/recovery'
 */
recovery.url = (options?: RouteQueryOptions) => {
    return recovery.definition.url + queryParams(options)
}

/**
* @see \Laravilt\Auth\Pages\Auth\TwoFactorRecovery::recovery
 * @see vendor/laravilt/auth/src/Pages/Auth/TwoFactorRecovery.php:403
 * @route '/admin/two-factor/recovery'
 */
recovery.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: recovery.url(options),
    method: 'get',
})
/**
* @see \Laravilt\Auth\Pages\Auth\TwoFactorRecovery::recovery
 * @see vendor/laravilt/auth/src/Pages/Auth/TwoFactorRecovery.php:403
 * @route '/admin/two-factor/recovery'
 */
recovery.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: recovery.url(options),
    method: 'head',
})

    /**
* @see \Laravilt\Auth\Pages\Auth\TwoFactorRecovery::recovery
 * @see vendor/laravilt/auth/src/Pages/Auth/TwoFactorRecovery.php:403
 * @route '/admin/two-factor/recovery'
 */
    const recoveryForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: recovery.url(options),
        method: 'get',
    })

            /**
* @see \Laravilt\Auth\Pages\Auth\TwoFactorRecovery::recovery
 * @see vendor/laravilt/auth/src/Pages/Auth/TwoFactorRecovery.php:403
 * @route '/admin/two-factor/recovery'
 */
        recoveryForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: recovery.url(options),
            method: 'get',
        })
            /**
* @see \Laravilt\Auth\Pages\Auth\TwoFactorRecovery::recovery
 * @see vendor/laravilt/auth/src/Pages/Auth/TwoFactorRecovery.php:403
 * @route '/admin/two-factor/recovery'
 */
        recoveryForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: recovery.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    recovery.form = recoveryForm
const twoFactor = {
    challenge: Object.assign(challenge, challengeF9272e),
resend: Object.assign(resend, resend),
recovery: Object.assign(recovery, recoveryA63da9),
}

export default twoFactor