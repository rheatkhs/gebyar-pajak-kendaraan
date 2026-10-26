import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../../wayfinder'
/**
 * @see vendor/laravilt/panel/src/PanelServiceProvider.php:1421
 * @route '/admin/draw-log'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/admin/draw-log',
} satisfies RouteDefinition<["post"]>

/**
 * @see vendor/laravilt/panel/src/PanelServiceProvider.php:1421
 * @route '/admin/draw-log'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
 * @see vendor/laravilt/panel/src/PanelServiceProvider.php:1421
 * @route '/admin/draw-log'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
 * @see vendor/laravilt/panel/src/PanelServiceProvider.php:1421
 * @route '/admin/draw-log'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
 * @see vendor/laravilt/panel/src/PanelServiceProvider.php:1421
 * @route '/admin/draw-log'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
const list = {
    store: Object.assign(store, store),
}

export default list