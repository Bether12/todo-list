import path from "node:path";
import HtmlWebpackPlugin from "html-webpack-plugin";
import { fileURLToPath } from "node:url";
import { type } from "node:os";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename)

export default {
    entry: {
        app: './src/index.js',
    },
    plugins: [
        new HtmlWebpackPlugin({
            template: "./src/index.html",
            title: "TODO List",
        }),
    ],
    module:{
        rules:[
            {
                test: /\.css$/i,
                use: ['style-loader', 'css-loader']
            },
            {
                test: /\.(png|svg|jpg|jpeg|gif)$/i,
                type: 'asset/resource'
            }
        ],
    },
    output:{
        filename: "[name].bundle.js",
        path: path.resolve(__dirname, 'dist'),
        clean: true,
    },
};