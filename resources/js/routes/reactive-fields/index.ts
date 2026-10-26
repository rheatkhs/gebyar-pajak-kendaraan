import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
/**
* @see \Laravilt\Forms\Http\Controllers\ReactiveFieldController::update
 * @see vendor/laravilt/forms/src/Http/Controllers/ReactiveFieldController.php:34
 * @route '/reactive-fields/update'
 */
export const update = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: update.url(options),
    method: 'post',
})

update.definition = {
    methods: ["post"],
    url: '/reactive-fields/update',
} satisfies RouteDefinition<["post"]>

/**
* @see \Laravilt\Forms\Http\Controllers\ReactiveFieldController::update
 * @see vendor/laravilt/forms/src/Http/Controllers/ReactiveFieldController.php:34
 * @route '/reactive-fields/update'
 */
update.url = (options?: RouteQueryOptions) => {
    return update.definition.url + queryParams(options)
}

/**
* @see \Laravilt\Forms\Http\Controllers\ReactiveFieldController::update
 * @see vendor/laravilt/forms/src/Http/Controllers/ReactiveFieldController.php:34
 * @route '/reactive-fields/update'
 */
update.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: update.url(options),
    method: 'post',
})

    /**
* @see \Laravilt\Forms\Http\Controllers\ReactiveFieldController::update
 * @see vendor/laravilt/forms/src/Http/Controllers/ReactiveFieldController.php:34
 * @route '/reactive-fields/update'
 */
    const updateForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(options),
        method: 'post',
    })

            /**
* @see \Laravilt\Forms\Http\Controllers\ReactiveFieldController::update
 * @see vendor/laravilt/forms/src/Http/Controllers/ReactiveFieldController.php:34
 * @route '/reactive-fields/update'
 */
        updateForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(options),
            method: 'post',
        })
    
    update.form = updateForm
const reactiveFields = {
    update: Object.assign(update, update),
}

export default reactiveFields