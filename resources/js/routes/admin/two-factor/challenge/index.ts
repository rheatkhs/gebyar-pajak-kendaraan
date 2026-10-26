import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../wayfinder'
/**
* @see \Laravilt\Auth\Pages\Auth\TwoFactorChallenge::verify
 * @see vendor/laravilt/auth/src/Pages/Auth/TwoFactorChallenge.php:92
 * @route '/admin/two-factor/challenge'
 */
export const verify = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: verify.url(options),
    method: 'post',
})

verify.definition = {
    methods: ["post"],
    url: '/admin/two-factor/challenge',
} satisfies RouteDefinition<["post"]>

/**
* @see \Laravilt\Auth\Pages\Auth\TwoFactorChallenge::verify
 * @see vendor/laravilt/auth/src/Pages/Auth/TwoFactorChallenge.php:92
 * @route '/admin/two-factor/challenge'
 */
verify.url = (options?: RouteQueryOptions) => {
    return verify.definition.url + queryParams(options)
}

/**
* @see \Laravilt\Auth\Pages\Auth\TwoFactorChallenge::verify
 * @see vendor/laravilt/auth/src/Pages/Auth/TwoFactorChallenge.php:92
 * @route '/admin/two-factor/challenge'
 */
verify.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: verify.url(options),
    method: 'post',
})

    /**
* @see \Laravilt\Auth\Pages\Auth\TwoFactorChallenge::verify
 * @see vendor/laravilt/auth/src/Pages/Auth/TwoFactorChallenge.php:92
 * @route '/admin/two-factor/challenge'
 */
    const verifyForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: verify.url(options),
        method: 'post',
    })

            /**
* @see \Laravilt\Auth\Pages\Auth\TwoFactorChallenge::verify
 * @see vendor/laravilt/auth/src/Pages/Auth/TwoFactorChallenge.php:92
 * @route '/admin/two-factor/challenge'
 */
        verifyForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: verify.url(options),
            method: 'post',
        })
    
    verify.form = verifyForm
const challenge = {
    verify: Object.assign(verify, verify),
}

export default challenge