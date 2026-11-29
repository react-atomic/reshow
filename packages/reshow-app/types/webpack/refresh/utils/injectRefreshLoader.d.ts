export default injectRefreshLoader;
export type ESModuleOptions = {
    /**
     * Files to explicitly exclude from flagged as ES Modules.
     */
    exclude?: string | RegExp | (string | RegExp)[] | undefined;
    /**
     * Files to explicitly include for flagged as ES Modules.
     */
    include?: string | RegExp | (string | RegExp)[] | undefined;
};
export type ReactRefreshLoaderOptions = {
    /**
     * Enables usage of ES6 `const` and `let` in generated runtime code.
     */
    const?: boolean | undefined;
    /**
     * Enables strict ES Modules compatible runtime.
     */
    esModule?: boolean | ESModuleOptions | undefined;
};
export type MatchObject = (str?: string | undefined) => boolean;
export type InjectLoaderOptions = {
    /**
     * A function to include/exclude files to be processed.
     */
    match: MatchObject;
    /**
     * Options passed to the loader.
     */
    options?: ReactRefreshLoaderOptions | undefined;
};
/**
 * @param {any} moduleData
 * @param {InjectLoaderOptions} injectOptions
 */
declare function injectRefreshLoader(moduleData: any, injectOptions: InjectLoaderOptions): any;
