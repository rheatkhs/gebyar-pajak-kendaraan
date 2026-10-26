import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
/**
* @see \Laravilt\Panel\Http\Controllers\LocaleController::update
 * @see vendor/laravilt/panel/src/Http/Controllers/LocaleController.php:13
 * @route '/admin/locale'
 */
export const update = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: update.url(options),
    method: 'post',
})

update.definition = {
    methods: ["post"],
    url: '/admin/locale',
} satisfies RouteDefinition<["post"]>

/**
* @see \Laravilt\Panel\Http\Controllers\LocaleController::update
 * @see vendor/laravilt/panel/src/Http/Controllers/LocaleController.php:13
 * @route '/admin/locale'
 */
update.url = (options?: RouteQueryOptions) => {
    return update.definition.url + queryParams(options)
}

/**
* @see \Laravilt\Panel\Http\Controllers\LocaleController::update
 * @see vendor/laravilt/panel/src/Http/Controllers/LocaleController.php:13
 * @route '/admin/locale'
 */
update.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: update.url(options),
    method: 'post',
})

    /**
* @see \Laravilt\Panel\Http\Controllers\LocaleController::update
 * @see vendor/laravilt/panel/src/Http/Controllers/LocaleController.php:13
 * @route '/admin/locale'
 */
    const updateForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(options),
        method: 'post',
    })

            /**
* @see \Laravilt\Panel\Http\Controllers\LocaleController::update
 * @see vendor/laravilt/panel/src/Http/Controllers/LocaleController.php:13
 * @route '/admin/locale'
 */
        updateForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(options),
            method: 'post',
        })
    
    update.form = updateForm
const locale = {
    update: Object.assign(update, update),
}

export default locale