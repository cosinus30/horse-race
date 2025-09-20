// Type declarations for Vuex to resolve module resolution issues
declare module 'vuex' {
  export interface ActionContext<S, R> {
    commit: (type: string, payload?: unknown) => void
    dispatch: (type: string, payload?: unknown) => Promise<unknown>
    state: S
    getters: Record<string, unknown>
    rootState: R
    rootGetters: Record<string, unknown>
  }

  export interface GetterTree<S, R> {
    [key: string]: (state: S, getters: Record<string, unknown>, rootState: R, rootGetters: Record<string, unknown>) => unknown
  }

  export interface MutationTree<S> {
    [key: string]: (state: S, payload?: unknown) => void
  }

  export interface ActionTree<S, R> {
    [key: string]: (context: ActionContext<S, R>, payload?: unknown) => unknown
  }

  export interface StoreOptions<S> {
    state?: S
    getters?: GetterTree<S, S>
    actions?: ActionTree<S, S>
    mutations?: MutationTree<S>
    modules?: Record<string, unknown>
    plugins?: unknown[]
    strict?: boolean
    devtools?: boolean
  }

  export interface Store<S> {
    readonly state: S
    readonly getters: Record<string, unknown>
    commit: (type: string, payload?: unknown, options?: unknown) => void
    dispatch: (type: string, payload?: unknown, options?: unknown) => Promise<unknown>
  }

  export function createStore<S>(options: StoreOptions<S>): Store<S>
}
