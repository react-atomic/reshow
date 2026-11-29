export function webpackServerBuild(root: string, main: {
    [x: string]: string;
}, lazyConfs?: any | undefined): {
    mode: string;
    devtool: boolean;
    entry: {
        [x: string]: string;
    };
    externals: any;
    output: Record<string, string>;
    optimization: Record<string, any>;
    plugins: any[];
    module: {
        rules: {
            oneOf: ({
                resourceQuery: RegExp;
                type: string;
                test?: undefined;
                exclude?: undefined;
                use?: undefined;
            } | {
                test: RegExp;
                exclude: RegExp[];
                use: {
                    loader: string;
                };
                resourceQuery?: undefined;
                type?: undefined;
            })[];
        }[];
    };
    resolve: {
        symlinks: boolean;
        extensions: string[];
        fallback: any;
        alias: any;
    };
    resolveLoader: {
        modules: string[];
    };
    cache: {
        type: string;
        allowCollectingMemory: boolean;
    };
} | {
    mode: string;
    devtool: boolean;
    entry: {
        [x: string]: string;
    };
    externals: any;
    output: Record<string, string>;
    optimization: Record<string, any>;
    plugins: any[];
    module: {
        rules: {
            oneOf: ({
                resourceQuery: RegExp;
                type: string;
                test?: undefined;
                exclude?: undefined;
                use?: undefined;
            } | {
                test: RegExp;
                exclude: RegExp[];
                use: {
                    loader: string;
                };
                resourceQuery?: undefined;
                type?: undefined;
            })[];
        }[];
    };
    resolve: {
        symlinks: boolean;
        extensions: string[];
        fallback: any;
        alias: any;
    };
    resolveLoader: {
        modules: string[];
    };
    cache?: undefined;
};
