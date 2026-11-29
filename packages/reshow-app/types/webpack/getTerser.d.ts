export default getTerser;
/**
 * terser-webpack-plugin Doc
 * https://github.com/webpack-contrib/terser-webpack-plugin
 *
 * SWC options
 * https://swc.rs/docs/configuration/minification
 * https://github.com/swc-project/swc/blob/main/node-swc/src/types.ts
 *
 */
declare function getTerser(): TerserPlugin<{
    compress: {
        passes: number;
        keep_classnames: true;
        dead_code: true;
        computed_props: true;
        directives: true;
    };
    mangle: {
        keepClassNames: boolean;
        keepFnNames: boolean;
        topLevel: boolean;
        safari10: true;
    };
    format: {
        comments: false;
    };
}>;
import TerserPlugin from "terser-webpack-plugin";
