import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../wayfinder'
/**
 * @see vendor/laravilt/panel/src/PanelServiceProvider.php:1421
 * @route '/admin'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/admin',
} satisfies RouteDefinition<["post"]>

/**
 * @see vendor/laravilt/panel/src/PanelServiceProvider.php:1421
 * @route '/admin'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
 * @see vendor/laravilt/panel/src/PanelServiceProvider.php:1421
 * @route '/admin'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})
const dashboard = {
    store: Object.assign(store, store),
}

export default dashboard