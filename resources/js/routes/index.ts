import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../wayfinder'
/**
* @see vendor/laravilt/panel/src/PanelServiceProvider.php:362
* @route '/login'
*/
export const login = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: login.url(options),
    method: 'get',
})

login.definition = {
    methods: ["get","head"],
    url: '/login',
} satisfies RouteDefinition<["get","head"]>

/**
* @see vendor/laravilt/panel/src/PanelServiceProvider.php:362
* @route '/login'
*/
login.url = (options?: RouteQueryOptions) => {
    return login.definition.url + queryParams(options)
}

/**
* @see vendor/laravilt/panel/src/PanelServiceProvider.php:362
* @route '/login'
*/
login.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: login.url(options),
    method: 'get',
})

/**
* @see vendor/laravilt/panel/src/PanelServiceProvider.php:362
* @route '/login'
*/
login.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: login.url(options),
    method: 'head',
})

/**
* @see vendor/laravilt/panel/src/PanelServiceProvider.php:362
* @route '/login'
*/
const loginForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: login.url(options),
    method: 'get',
})

/**
* @see vendor/laravilt/panel/src/PanelServiceProvider.php:362
* @route '/login'
*/
loginForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: login.url(options),
    method: 'get',
})

/**
* @see vendor/laravilt/panel/src/PanelServiceProvider.php:362
* @route '/login'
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
* @see \Laravel\Fortify\Http\Controllers\AuthenticatedSessionController::logout
* @see vendor/laravel/fortify/src/Http/Controllers/AuthenticatedSessionController.php:100
* @route '/logout'
*/
export const logout = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: logout.url(options),
    method: 'post',
})

logout.definition = {
    methods: ["post"],
    url: '/logout',
} satisfies RouteDefinition<["post"]>

/**
* @see \Laravel\Fortify\Http\Controllers\AuthenticatedSessionController::logout
* @see vendor/laravel/fortify/src/Http/Controllers/AuthenticatedSessionController.php:100
* @route '/logout'
*/
logout.url = (options?: RouteQueryOptions) => {
    return logout.definition.url + queryParams(options)
}

/**
* @see \Laravel\Fortify\Http\Controllers\AuthenticatedSessionController::logout
* @see vendor/laravel/fortify/src/Http/Controllers/AuthenticatedSessionController.php:100
* @route '/logout'
*/
logout.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: logout.url(options),
    method: 'post',
})

/**
* @see \Laravel\Fortify\Http\Controllers\AuthenticatedSessionController::logout
* @see vendor/laravel/fortify/src/Http/Controllers/AuthenticatedSessionController.php:100
* @route '/logout'
*/
const logoutForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: logout.url(options),
    method: 'post',
})

/**
* @see \Laravel\Fortify\Http\Controllers\AuthenticatedSessionController::logout
* @see vendor/laravel/fortify/src/Http/Controllers/AuthenticatedSessionController.php:100
* @route '/logout'
*/
logoutForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: logout.url(options),
    method: 'post',
})

logout.form = logoutForm

/**
* @see \Laravel\Fortify\Http\Controllers\RegisteredUserController::register
* @see vendor/laravel/fortify/src/Http/Controllers/RegisteredUserController.php:41
* @route '/register'
*/
export const register = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: register.url(options),
    method: 'get',
})

register.definition = {
    methods: ["get","head"],
    url: '/register',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Laravel\Fortify\Http\Controllers\RegisteredUserController::register
* @see vendor/laravel/fortify/src/Http/Controllers/RegisteredUserController.php:41
* @route '/register'
*/
register.url = (options?: RouteQueryOptions) => {
    return register.definition.url + queryParams(options)
}

/**
* @see \Laravel\Fortify\Http\Controllers\RegisteredUserController::register
* @see vendor/laravel/fortify/src/Http/Controllers/RegisteredUserController.php:41
* @route '/register'
*/
register.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: register.url(options),
    method: 'get',
})

/**
* @see \Laravel\Fortify\Http\Controllers\RegisteredUserController::register
* @see vendor/laravel/fortify/src/Http/Controllers/RegisteredUserController.php:41
* @route '/register'
*/
register.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: register.url(options),
    method: 'head',
})

/**
* @see \Laravel\Fortify\Http\Controllers\RegisteredUserController::register
* @see vendor/laravel/fortify/src/Http/Controllers/RegisteredUserController.php:41
* @route '/register'
*/
const registerForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: register.url(options),
    method: 'get',
})

/**
* @see \Laravel\Fortify\Http\Controllers\RegisteredUserController::register
* @see vendor/laravel/fortify/src/Http/Controllers/RegisteredUserController.php:41
* @route '/register'
*/
registerForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: register.url(options),
    method: 'get',
})

/**
* @see \Laravel\Fortify\Http\Controllers\RegisteredUserController::register
* @see vendor/laravel/fortify/src/Http/Controllers/RegisteredUserController.php:41
* @route '/register'
*/
registerForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: register.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

register.form = registerForm

/**
* @see routes/web.php:8
* @route '/'
*/
export const home = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: home.url(options),
    method: 'get',
})

home.definition = {
    methods: ["get","head"],
    url: '/',
} satisfies RouteDefinition<["get","head"]>

/**
* @see routes/web.php:8
* @route '/'
*/
home.url = (options?: RouteQueryOptions) => {
    return home.definition.url + queryParams(options)
}

/**
* @see routes/web.php:8
* @route '/'
*/
home.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: home.url(options),
    method: 'get',
})

/**
* @see routes/web.php:8
* @route '/'
*/
home.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: home.url(options),
    method: 'head',
})

/**
* @see routes/web.php:8
* @route '/'
*/
const homeForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: home.url(options),
    method: 'get',
})

/**
* @see routes/web.php:8
* @route '/'
*/
homeForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: home.url(options),
    method: 'get',
})

/**
* @see routes/web.php:8
* @route '/'
*/
homeForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: home.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

home.form = homeForm

/**
* @see routes/web.php:16
* @route '/welcome'
*/
export const welcome = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: welcome.url(options),
    method: 'get',
})

welcome.definition = {
    methods: ["get","head"],
    url: '/welcome',
} satisfies RouteDefinition<["get","head"]>

/**
* @see routes/web.php:16
* @route '/welcome'
*/
welcome.url = (options?: RouteQueryOptions) => {
    return welcome.definition.url + queryParams(options)
}

/**
* @see routes/web.php:16
* @route '/welcome'
*/
welcome.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: welcome.url(options),
    method: 'get',
})

/**
* @see routes/web.php:16
* @route '/welcome'
*/
welcome.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: welcome.url(options),
    method: 'head',
})

/**
* @see routes/web.php:16
* @route '/welcome'
*/
const welcomeForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: welcome.url(options),
    method: 'get',
})

/**
* @see routes/web.php:16
* @route '/welcome'
*/
welcomeForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: welcome.url(options),
    method: 'get',
})

/**
* @see routes/web.php:16
* @route '/welcome'
*/
welcomeForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: welcome.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

welcome.form = welcomeForm

/**
* @see routes/web.php:20
* @route '/operator'
*/
export const operator = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: operator.url(options),
    method: 'get',
})

operator.definition = {
    methods: ["get","head"],
    url: '/operator',
} satisfies RouteDefinition<["get","head"]>

/**
* @see routes/web.php:20
* @route '/operator'
*/
operator.url = (options?: RouteQueryOptions) => {
    return operator.definition.url + queryParams(options)
}

/**
* @see routes/web.php:20
* @route '/operator'
*/
operator.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: operator.url(options),
    method: 'get',
})

/**
* @see routes/web.php:20
* @route '/operator'
*/
operator.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: operator.url(options),
    method: 'head',
})

/**
* @see routes/web.php:20
* @route '/operator'
*/
const operatorForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: operator.url(options),
    method: 'get',
})

/**
* @see routes/web.php:20
* @route '/operator'
*/
operatorForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: operator.url(options),
    method: 'get',
})

/**
* @see routes/web.php:20
* @route '/operator'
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
* @see routes/web.php:37
* @route '/panduan'
*/
export const panduan = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: panduan.url(options),
    method: 'get',
})

panduan.definition = {
    methods: ["get","head"],
    url: '/panduan',
} satisfies RouteDefinition<["get","head"]>

/**
* @see routes/web.php:37
* @route '/panduan'
*/
panduan.url = (options?: RouteQueryOptions) => {
    return panduan.definition.url + queryParams(options)
}

/**
* @see routes/web.php:37
* @route '/panduan'
*/
panduan.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: panduan.url(options),
    method: 'get',
})

/**
* @see routes/web.php:37
* @route '/panduan'
*/
panduan.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: panduan.url(options),
    method: 'head',
})

/**
* @see routes/web.php:37
* @route '/panduan'
*/
const panduanForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: panduan.url(options),
    method: 'get',
})

/**
* @see routes/web.php:37
* @route '/panduan'
*/
panduanForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: panduan.url(options),
    method: 'get',
})

/**
* @see routes/web.php:37
* @route '/panduan'
*/
panduanForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: panduan.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

panduan.form = panduanForm

/**
* @see \App\Http\Controllers\StageController::stage
* @see app/Http/Controllers/StageController.php:27
* @route '/stage'
*/
export const stage = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: stage.url(options),
    method: 'get',
})

stage.definition = {
    methods: ["get","head"],
    url: '/stage',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\StageController::stage
* @see app/Http/Controllers/StageController.php:27
* @route '/stage'
*/
stage.url = (options?: RouteQueryOptions) => {
    return stage.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\StageController::stage
* @see app/Http/Controllers/StageController.php:27
* @route '/stage'
*/
stage.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: stage.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StageController::stage
* @see app/Http/Controllers/StageController.php:27
* @route '/stage'
*/
stage.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: stage.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\StageController::stage
* @see app/Http/Controllers/StageController.php:27
* @route '/stage'
*/
const stageForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: stage.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StageController::stage
* @see app/Http/Controllers/StageController.php:27
* @route '/stage'
*/
stageForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: stage.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StageController::stage
* @see app/Http/Controllers/StageController.php:27
* @route '/stage'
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

/**
* @see \App\Http\Controllers\BeritaAcaraController::beritaAcara
* @see app/Http/Controllers/BeritaAcaraController.php:16
* @route '/berita-acara'
*/
export const beritaAcara = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: beritaAcara.url(options),
    method: 'get',
})

beritaAcara.definition = {
    methods: ["get","head"],
    url: '/berita-acara',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\BeritaAcaraController::beritaAcara
* @see app/Http/Controllers/BeritaAcaraController.php:16
* @route '/berita-acara'
*/
beritaAcara.url = (options?: RouteQueryOptions) => {
    return beritaAcara.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\BeritaAcaraController::beritaAcara
* @see app/Http/Controllers/BeritaAcaraController.php:16
* @route '/berita-acara'
*/
beritaAcara.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: beritaAcara.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\BeritaAcaraController::beritaAcara
* @see app/Http/Controllers/BeritaAcaraController.php:16
* @route '/berita-acara'
*/
beritaAcara.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: beritaAcara.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\BeritaAcaraController::beritaAcara
* @see app/Http/Controllers/BeritaAcaraController.php:16
* @route '/berita-acara'
*/
const beritaAcaraForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: beritaAcara.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\BeritaAcaraController::beritaAcara
* @see app/Http/Controllers/BeritaAcaraController.php:16
* @route '/berita-acara'
*/
beritaAcaraForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: beritaAcara.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\BeritaAcaraController::beritaAcara
* @see app/Http/Controllers/BeritaAcaraController.php:16
* @route '/berita-acara'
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
