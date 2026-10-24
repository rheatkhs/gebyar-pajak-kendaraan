import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../../../wayfinder'
/**
 * @see vendor/laravilt/panel/src/PanelServiceProvider.php:1421
 * @route '/admin/prize/create'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/admin/prize/create',
} satisfies RouteDefinition<["post"]>

/**
 * @see vendor/laravilt/panel/src/PanelServiceProvider.php:1421
 * @route '/admin/prize/create'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
 * @see vendor/laravilt/panel/src/PanelServiceProvider.php:1421
 * @route '/admin/prize/create'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})
const create = {
    store: Object.assign(store, store),
}

export default create