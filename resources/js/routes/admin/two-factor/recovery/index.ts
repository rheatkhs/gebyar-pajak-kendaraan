import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../../wayfinder'
/**
* @see \Laravilt\Auth\Pages\Auth\TwoFactorRecovery::verify
 * @see vendor/laravilt/auth/src/Pages/Auth/TwoFactorRecovery.php:40
 * @route '/admin/two-factor/recovery'
 */
export const verify = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: verify.url(options),
    method: 'post',
})

verify.definition = {
    methods: ["post"],
    url: '/admin/two-factor/recovery',
} satisfies RouteDefinition<["post"]>

/**
* @see \Laravilt\Auth\Pages\Auth\TwoFactorRecovery::verify
 * @see vendor/laravilt/auth/src/Pages/Auth/TwoFactorRecovery.php:40
 * @route '/admin/two-factor/recovery'
 */
verify.url = (options?: RouteQueryOptions) => {
    return verify.definition.url + queryParams(options)
}

/**
* @see \Laravilt\Auth\Pages\Auth\TwoFactorRecovery::verify
 * @see vendor/laravilt/auth/src/Pages/Auth/TwoFactorRecovery.php:40
 * @route '/admin/two-factor/recovery'
 */
verify.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: verify.url(options),
    method: 'post',
})
const recovery = {
    verify: Object.assign(verify, verify),
}

export default recovery