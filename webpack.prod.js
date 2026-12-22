/* eslint-disable */
const { merge } = require('webpack-merge');
const MinimizerPlugin = require('minimizer-webpack-plugin');
const common = require('./webpack.common.js');

module.exports = merge(common, {
    mode: 'production',
    devtool: 'source-map',
    optimization: {
        // webpack >= 5.114 minifies with its own built-in minifier, which
        // miscompiles `a ??= b` (emits `a??a=b`) in the plotly.js bundle.
        // Keep using terser until that is fixed upstream.
        minimizer: [
            new MinimizerPlugin({
                minify: MinimizerPlugin.terserMinify
            })
        ]
    }
});
