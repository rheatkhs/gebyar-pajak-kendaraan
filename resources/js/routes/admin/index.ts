import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../wayfinder'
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
import dashboard074181 from './dashboard'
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
dashboard: Object.assign(dashboard, dashboard074181),
resources: Object.assign(resources, resources),
tables: Object.assign(tables, tables),
}

export default admin