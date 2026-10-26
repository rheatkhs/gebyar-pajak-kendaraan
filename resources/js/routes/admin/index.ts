import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
import loginDf2c2a from './login'
import password from './password'
import auth from './auth'
import twoFactor from './two-factor'
import passkey from './passkey'
import magicLink from './magic-link'
import locale from './locale'
import settings69f00b from './settings'
import notifications from './notifications'
import select from './select'
import beritaAcara4e6d1d from './berita-acara'
import dashboard074181 from './dashboard'
import operator116b58 from './operator'
import stage0c51da from './stage'
import resources from './resources'
import tables from './tables'
/**
* @see \Laravilt\Auth\Pages\Login::login
 * @see vendor/laravilt/auth/src/Pages/Login.php:403
 * @route '/admin/login'
 */
export const login = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: login.url(options),
    method: 'get',
})

login.definition = {
    methods: ["get","head"],
    url: '/admin/login',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Laravilt\Auth\Pages\Login::login
 * @see vendor/laravilt/auth/src/Pages/Login.php:403
 * @route '/admin/login'
 */
login.url = (options?: RouteQueryOptions) => {
    return login.definition.url + queryParams(options)
}

/**
* @see \Laravilt\Auth\Pages\Login::login
 * @see vendor/laravilt/auth/src/Pages/Login.php:403
 * @route '/admin/login'
 */
login.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: login.url(options),
    method: 'get',
})
/**
* @see \Laravilt\Auth\Pages\Login::login
 * @see vendor/laravilt/auth/src/Pages/Login.php:403
 * @route '/admin/login'
 */
login.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: login.url(options),
    method: 'head',
})

    /**
* @see \Laravilt\Auth\Pages\Login::login
 * @see vendor/laravilt/auth/src/Pages/Login.php:403
 * @route '/admin/login'
 */
    const loginForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: login.url(options),
        method: 'get',
    })

            /**
* @see \Laravilt\Auth\Pages\Login::login
 * @see vendor/laravilt/auth/src/Pages/Login.php:403
 * @route '/admin/login'
 */
        loginForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: login.url(options),
            method: 'get',
        })
            /**
* @see \Laravilt\Auth\Pages\Login::login
 * @see vendor/laravilt/auth/src/Pages/Login.php:403
 * @route '/admin/login'
 */
        loginForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: login.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    login.form = loginForm
/**
* @see \Laravilt\Auth\Pages\Login::logout
 * @see vendor/laravilt/auth/src/Pages/Login.php:210
 * @route '/admin/logout'
 */
export const logout = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: logout.url(options),
    method: 'post',
})

logout.definition = {
    methods: ["post"],
    url: '/admin/logout',
} satisfies RouteDefinition<["post"]>

/**
* @see \Laravilt\Auth\Pages\Login::logout
 * @see vendor/laravilt/auth/src/Pages/Login.php:210
 * @route '/admin/logout'
 */
logout.url = (options?: RouteQueryOptions) => {
    return logout.definition.url + queryParams(options)
}

/**
* @see \Laravilt\Auth\Pages\Login::logout
 * @see vendor/laravilt/auth/src/Pages/Login.php:210
 * @route '/admin/logout'
 */
logout.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: logout.url(options),
    method: 'post',
})

    /**
* @see \Laravilt\Auth\Pages\Login::logout
 * @see vendor/laravilt/auth/src/Pages/Login.php:210
 * @route '/admin/logout'
 */
    const logoutForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: logout.url(options),
        method: 'post',
    })

            /**
* @see \Laravilt\Auth\Pages\Login::logout
 * @see vendor/laravilt/auth/src/Pages/Login.php:210
 * @route '/admin/logout'
 */
        logoutForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: logout.url(options),
            method: 'post',
        })
    
    logout.form = logoutForm
/**
 * @see vendor/laravilt/panel/src/Concerns/HasAuth.php:1257
 * @route '/admin/profile'
 */
export const profile = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: profile.url(options),
    method: 'get',
})

profile.definition = {
    methods: ["get","head"],
    url: '/admin/profile',
} satisfies RouteDefinition<["get","head"]>

/**
 * @see vendor/laravilt/panel/src/Concerns/HasAuth.php:1257
 * @route '/admin/profile'
 */
profile.url = (options?: RouteQueryOptions) => {
    return profile.definition.url + queryParams(options)
}

/**
 * @see vendor/laravilt/panel/src/Concerns/HasAuth.php:1257
 * @route '/admin/profile'
 */
profile.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: profile.url(options),
    method: 'get',
})
/**
 * @see vendor/laravilt/panel/src/Concerns/HasAuth.php:1257
 * @route '/admin/profile'
 */
profile.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: profile.url(options),
    method: 'head',
})

    /**
 * @see vendor/laravilt/panel/src/Concerns/HasAuth.php:1257
 * @route '/admin/profile'
 */
    const profileForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: profile.url(options),
        method: 'get',
    })

            /**
 * @see vendor/laravilt/panel/src/Concerns/HasAuth.php:1257
 * @route '/admin/profile'
 */
        profileForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: profile.url(options),
            method: 'get',
        })
            /**
 * @see vendor/laravilt/panel/src/Concerns/HasAuth.php:1257
 * @route '/admin/profile'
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
* @see \Laravilt\Auth\Clusters\Settings::settings
 * @see vendor/laravilt/auth/src/Clusters/Settings.php:39
 * @route '/admin/settings'
 */
export const settings = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: settings.url(options),
    method: 'get',
})

settings.definition = {
    methods: ["get","head"],
    url: '/admin/settings',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Laravilt\Auth\Clusters\Settings::settings
 * @see vendor/laravilt/auth/src/Clusters/Settings.php:39
 * @route '/admin/settings'
 */
settings.url = (options?: RouteQueryOptions) => {
    return settings.definition.url + queryParams(options)
}

/**
* @see \Laravilt\Auth\Clusters\Settings::settings
 * @see vendor/laravilt/auth/src/Clusters/Settings.php:39
 * @route '/admin/settings'
 */
settings.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: settings.url(options),
    method: 'get',
})
/**
* @see \Laravilt\Auth\Clusters\Settings::settings
 * @see vendor/laravilt/auth/src/Clusters/Settings.php:39
 * @route '/admin/settings'
 */
settings.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: settings.url(options),
    method: 'head',
})

    /**
* @see \Laravilt\Auth\Clusters\Settings::settings
 * @see vendor/laravilt/auth/src/Clusters/Settings.php:39
 * @route '/admin/settings'
 */
    const settingsForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: settings.url(options),
        method: 'get',
    })

            /**
* @see \Laravilt\Auth\Clusters\Settings::settings
 * @see vendor/laravilt/auth/src/Clusters/Settings.php:39
 * @route '/admin/settings'
 */
        settingsForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: settings.url(options),
            method: 'get',
        })
            /**
* @see \Laravilt\Auth\Clusters\Settings::settings
 * @see vendor/laravilt/auth/src/Clusters/Settings.php:39
 * @route '/admin/settings'
 */
        settingsForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: settings.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    settings.form = settingsForm
/**
* @see \App\Laravilt\Admin\Pages\BeritaAcara::beritaAcara
 * @see app/Laravilt/Admin/Pages/BeritaAcara.php:403
 * @route '/admin/berita-acara'
 */
export const beritaAcara = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: beritaAcara.url(options),
    method: 'get',
})

beritaAcara.definition = {
    methods: ["get","head"],
    url: '/admin/berita-acara',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Laravilt\Admin\Pages\BeritaAcara::beritaAcara
 * @see app/Laravilt/Admin/Pages/BeritaAcara.php:403
 * @route '/admin/berita-acara'
 */
beritaAcara.url = (options?: RouteQueryOptions) => {
    return beritaAcara.definition.url + queryParams(options)
}

/**
* @see \App\Laravilt\Admin\Pages\BeritaAcara::beritaAcara
 * @see app/Laravilt/Admin/Pages/BeritaAcara.php:403
 * @route '/admin/berita-acara'
 */
beritaAcara.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: beritaAcara.url(options),
    method: 'get',
})
/**
* @see \App\Laravilt\Admin\Pages\BeritaAcara::beritaAcara
 * @see app/Laravilt/Admin/Pages/BeritaAcara.php:403
 * @route '/admin/berita-acara'
 */
beritaAcara.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: beritaAcara.url(options),
    method: 'head',
})

    /**
* @see \App\Laravilt\Admin\Pages\BeritaAcara::beritaAcara
 * @see app/Laravilt/Admin/Pages/BeritaAcara.php:403
 * @route '/admin/berita-acara'
 */
    const beritaAcaraForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: beritaAcara.url(options),
        method: 'get',
    })

            /**
* @see \App\Laravilt\Admin\Pages\BeritaAcara::beritaAcara
 * @see app/Laravilt/Admin/Pages/BeritaAcara.php:403
 * @route '/admin/berita-acara'
 */
        beritaAcaraForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: beritaAcara.url(options),
            method: 'get',
        })
            /**
* @see \App\Laravilt\Admin\Pages\BeritaAcara::beritaAcara
 * @see app/Laravilt/Admin/Pages/BeritaAcara.php:403
 * @route '/admin/berita-acara'
 */
        beritaAcaraForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: beritaAcara.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    beritaAcara.form = beritaAcaraForm
/**
* @see \App\Laravilt\Admin\Pages\Dashboard::dashboard
 * @see app/Laravilt/Admin/Pages/Dashboard.php:403
 * @route '/admin'
 */
export const dashboard = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: dashboard.url(options),
    method: 'get',
})

dashboard.definition = {
    methods: ["get","head"],
    url: '/admin',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Laravilt\Admin\Pages\Dashboard::dashboard
 * @see app/Laravilt/Admin/Pages/Dashboard.php:403
 * @route '/admin'
 */
dashboard.url = (options?: RouteQueryOptions) => {
    return dashboard.definition.url + queryParams(options)
}

/**
* @see \App\Laravilt\Admin\Pages\Dashboard::dashboard
 * @see app/Laravilt/Admin/Pages/Dashboard.php:403
 * @route '/admin'
 */
dashboard.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: dashboard.url(options),
    method: 'get',
})
/**
* @see \App\Laravilt\Admin\Pages\Dashboard::dashboard
 * @see app/Laravilt/Admin/Pages/Dashboard.php:403
 * @route '/admin'
 */
dashboard.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: dashboard.url(options),
    method: 'head',
})

    /**
* @see \App\Laravilt\Admin\Pages\Dashboard::dashboard
 * @see app/Laravilt/Admin/Pages/Dashboard.php:403
 * @route '/admin'
 */
    const dashboardForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: dashboard.url(options),
        method: 'get',
    })

            /**
* @see \App\Laravilt\Admin\Pages\Dashboard::dashboard
 * @see app/Laravilt/Admin/Pages/Dashboard.php:403
 * @route '/admin'
 */
        dashboardForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: dashboard.url(options),
            method: 'get',
        })
            /**
* @see \App\Laravilt\Admin\Pages\Dashboard::dashboard
 * @see app/Laravilt/Admin/Pages/Dashboard.php:403
 * @route '/admin'
 */
        dashboardForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: dashboard.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    dashboard.form = dashboardForm
/**
* @see \App\Laravilt\Admin\Pages\Operator::operator
 * @see app/Laravilt/Admin/Pages/Operator.php:403
 * @route '/admin/operator'
 */
export const operator = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: operator.url(options),
    method: 'get',
})

operator.definition = {
    methods: ["get","head"],
    url: '/admin/operator',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Laravilt\Admin\Pages\Operator::operator
 * @see app/Laravilt/Admin/Pages/Operator.php:403
 * @route '/admin/operator'
 */
operator.url = (options?: RouteQueryOptions) => {
    return operator.definition.url + queryParams(options)
}

/**
* @see \App\Laravilt\Admin\Pages\Operator::operator
 * @see app/Laravilt/Admin/Pages/Operator.php:403
 * @route '/admin/operator'
 */
operator.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: operator.url(options),
    method: 'get',
})
/**
* @see \App\Laravilt\Admin\Pages\Operator::operator
 * @see app/Laravilt/Admin/Pages/Operator.php:403
 * @route '/admin/operator'
 */
operator.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: operator.url(options),
    method: 'head',
})

    /**
* @see \App\Laravilt\Admin\Pages\Operator::operator
 * @see app/Laravilt/Admin/Pages/Operator.php:403
 * @route '/admin/operator'
 */
    const operatorForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: operator.url(options),
        method: 'get',
    })

            /**
* @see \App\Laravilt\Admin\Pages\Operator::operator
 * @see app/Laravilt/Admin/Pages/Operator.php:403
 * @route '/admin/operator'
 */
        operatorForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: operator.url(options),
            method: 'get',
        })
            /**
* @see \App\Laravilt\Admin\Pages\Operator::operator
 * @see app/Laravilt/Admin/Pages/Operator.php:403
 * @route '/admin/operator'
 */
        operatorForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: operator.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    operator.form = operatorForm
/**
* @see \App\Laravilt\Admin\Pages\Stage::stage
 * @see app/Laravilt/Admin/Pages/Stage.php:403
 * @route '/admin/stage'
 */
export const stage = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: stage.url(options),
    method: 'get',
})

stage.definition = {
    methods: ["get","head"],
    url: '/admin/stage',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Laravilt\Admin\Pages\Stage::stage
 * @see app/Laravilt/Admin/Pages/Stage.php:403
 * @route '/admin/stage'
 */
stage.url = (options?: RouteQueryOptions) => {
    return stage.definition.url + queryParams(options)
}

/**
* @see \App\Laravilt\Admin\Pages\Stage::stage
 * @see app/Laravilt/Admin/Pages/Stage.php:403
 * @route '/admin/stage'
 */
stage.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: stage.url(options),
    method: 'get',
})
/**
* @see \App\Laravilt\Admin\Pages\Stage::stage
 * @see app/Laravilt/Admin/Pages/Stage.php:403
 * @route '/admin/stage'
 */
stage.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: stage.url(options),
    method: 'head',
})

    /**
* @see \App\Laravilt\Admin\Pages\Stage::stage
 * @see app/Laravilt/Admin/Pages/Stage.php:403
 * @route '/admin/stage'
 */
    const stageForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: stage.url(options),
        method: 'get',
    })

            /**
* @see \App\Laravilt\Admin\Pages\Stage::stage
 * @see app/Laravilt/Admin/Pages/Stage.php:403
 * @route '/admin/stage'
 */
        stageForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: stage.url(options),
            method: 'get',
        })
            /**
* @see \App\Laravilt\Admin\Pages\Stage::stage
 * @see app/Laravilt/Admin/Pages/Stage.php:403
 * @route '/admin/stage'
 */
        stageForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: stage.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    stage.form = stageForm
const admin = {
    login: Object.assign(login, loginDf2c2a),
password: Object.assign(password, password),
auth: Object.assign(auth, auth),
twoFactor: Object.assign(twoFactor, twoFactor),
passkey: Object.assign(passkey, passkey),
magicLink: Object.assign(magicLink, magicLink),
logout: Object.assign(logout, logout),
locale: Object.assign(locale, locale),
settings: Object.assign(settings, settings69f00b),
profile: Object.assign(profile, profile),
notifications: Object.assign(notifications, notifications),
select: Object.assign(select, select),
beritaAcara: Object.assign(beritaAcara, beritaAcara4e6d1d),
dashboard: Object.assign(dashboard, dashboard074181),
operator: Object.assign(operator, operator116b58),
stage: Object.assign(stage, stage0c51da),
resources: Object.assign(resources, resources),
tables: Object.assign(tables, tables),
}

export default admin