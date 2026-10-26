import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
/**
* @see \Laravilt\Auth\Pages\Profile::profile
 * @see vendor/laravilt/auth/src/Pages/Profile.php:403
 * @route '/admin/settings/profile'
 */
export const profile = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: profile.url(options),
    method: 'get',
})

profile.definition = {
    methods: ["get","head"],
    url: '/admin/settings/profile',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Laravilt\Auth\Pages\Profile::profile
 * @see vendor/laravilt/auth/src/Pages/Profile.php:403
 * @route '/admin/settings/profile'
 */
profile.url = (options?: RouteQueryOptions) => {
    return profile.definition.url + queryParams(options)
}

/**
* @see \Laravilt\Auth\Pages\Profile::profile
 * @see vendor/laravilt/auth/src/Pages/Profile.php:403
 * @route '/admin/settings/profile'
 */
profile.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: profile.url(options),
    method: 'get',
})
/**
* @see \Laravilt\Auth\Pages\Profile::profile
 * @see vendor/laravilt/auth/src/Pages/Profile.php:403
 * @route '/admin/settings/profile'
 */
profile.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: profile.url(options),
    method: 'head',
})

    /**
* @see \Laravilt\Auth\Pages\Profile::profile
 * @see vendor/laravilt/auth/src/Pages/Profile.php:403
 * @route '/admin/settings/profile'
 */
    const profileForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: profile.url(options),
        method: 'get',
    })

            /**
* @see \Laravilt\Auth\Pages\Profile::profile
 * @see vendor/laravilt/auth/src/Pages/Profile.php:403
 * @route '/admin/settings/profile'
 */
        profileForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: profile.url(options),
            method: 'get',
        })
            /**
* @see \Laravilt\Auth\Pages\Profile::profile
 * @see vendor/laravilt/auth/src/Pages/Profile.php:403
 * @route '/admin/settings/profile'
 */
        profileForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: profile.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    profile.form = profileForm
/**
* @see \Laravilt\Auth\Pages\Profile\ChangePassword::changePassword
 * @see vendor/laravilt/auth/src/Pages/Profile/ChangePassword.php:403
 * @route '/admin/settings/change-password'
 */
export const changePassword = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: changePassword.url(options),
    method: 'get',
})

changePassword.definition = {
    methods: ["get","head"],
    url: '/admin/settings/change-password',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Laravilt\Auth\Pages\Profile\ChangePassword::changePassword
 * @see vendor/laravilt/auth/src/Pages/Profile/ChangePassword.php:403
 * @route '/admin/settings/change-password'
 */
changePassword.url = (options?: RouteQueryOptions) => {
    return changePassword.definition.url + queryParams(options)
}

/**
* @see \Laravilt\Auth\Pages\Profile\ChangePassword::changePassword
 * @see vendor/laravilt/auth/src/Pages/Profile/ChangePassword.php:403
 * @route '/admin/settings/change-password'
 */
changePassword.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: changePassword.url(options),
    method: 'get',
})
/**
* @see \Laravilt\Auth\Pages\Profile\ChangePassword::changePassword
 * @see vendor/laravilt/auth/src/Pages/Profile/ChangePassword.php:403
 * @route '/admin/settings/change-password'
 */
changePassword.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: changePassword.url(options),
    method: 'head',
})

    /**
* @see \Laravilt\Auth\Pages\Profile\ChangePassword::changePassword
 * @see vendor/laravilt/auth/src/Pages/Profile/ChangePassword.php:403
 * @route '/admin/settings/change-password'
 */
    const changePasswordForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: changePassword.url(options),
        method: 'get',
    })

            /**
* @see \Laravilt\Auth\Pages\Profile\ChangePassword::changePassword
 * @see vendor/laravilt/auth/src/Pages/Profile/ChangePassword.php:403
 * @route '/admin/settings/change-password'
 */
        changePasswordForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: changePassword.url(options),
            method: 'get',
        })
            /**
* @see \Laravilt\Auth\Pages\Profile\ChangePassword::changePassword
 * @see vendor/laravilt/auth/src/Pages/Profile/ChangePassword.php:403
 * @route '/admin/settings/change-password'
 */
        changePasswordForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: changePassword.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    changePassword.form = changePasswordForm
/**
 * @see vendor/laravilt/panel/src/PanelServiceProvider.php:1421
 * @route '/admin/settings'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/admin/settings',
} satisfies RouteDefinition<["post"]>

/**
 * @see vendor/laravilt/panel/src/PanelServiceProvider.php:1421
 * @route '/admin/settings'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
 * @see vendor/laravilt/panel/src/PanelServiceProvider.php:1421
 * @route '/admin/settings'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
 * @see vendor/laravilt/panel/src/PanelServiceProvider.php:1421
 * @route '/admin/settings'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
 * @see vendor/laravilt/panel/src/PanelServiceProvider.php:1421
 * @route '/admin/settings'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
const settings = {
    store: Object.assign(store, store),
}

export default settings