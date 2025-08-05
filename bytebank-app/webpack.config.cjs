// webpack.config.js
const HtmlWebpackPlugin = require("html-webpack-plugin");
const { ModuleFederationPlugin } = require("webpack").container;
const path = require("path");
const deps = require("./package.json").dependencies;
const Dotenv = require("dotenv-webpack");

module.exports = {
  entry: "./src/main.tsx", // Ponto de entrada da sua aplicação
  mode: "development",
  target: ["web", "es2017"],
  optimization: {
    minimize: false,
    runtimeChunk: false,
    splitChunks: false,
  },
  devServer: {
    port: 4201, // Porta onde o MFE React irá rodar
    open: true,
    headers: {
      "Access-Control-Allow-Origin": "*", // Habilita o CORS para o Host Angular
    },
    devMiddleware: {
      // Força o webpack-dev-server a escrever os arquivos no disco.
      // Isso garante que o remoteEntry.js exista fisicamente e possa ser servido.
      writeToDisk: true,
    },
    static: {
      directory: path.join(__dirname, "dist"),
    },
  },
  output: {
    publicPath: "auto",
    path: path.resolve(__dirname, "dist"),
    filename: "[name].js",
    clean: true,
  },
  experiments: {
    outputModule: true,
  },
  resolve: {
    extensions: [".ts", ".tsx", ".js", ".json"],
    alias: {
      "@components": path.resolve(__dirname, "src/components"),
      "@services": path.resolve(__dirname, "src/services"),
      "@pages": path.resolve(__dirname, "src/pages"),
      "@utils": path.resolve(__dirname, "src/utils"),
      "@hooks": path.resolve(__dirname, "src/hooks"),
      "@assets": path.resolve(__dirname, "src/assets"),
      "@routes": path.resolve(__dirname, "src/routes"),
      "@styles": path.resolve(__dirname, "src/styles"),
      "@config": path.resolve(__dirname, "src/config"),
      "@store": path.resolve(__dirname, "src/store"),
    },
  },
  module: {
    rules: [
      {
        // Usa o Babel para transpilar arquivos TSX e JS
        test: /\.(ts|tsx|js)$/,
        loader: "babel-loader",
        exclude: /node_modules/,
      },
      {
        test: /\.css$/,
        use: ["style-loader", "css-loader"], // Processa da direita para a esquerda
      },
      // Regra para imagens e outros tipos de arquivos
      {
        test: /\.(png|jpe?g|gif|svg)$/i,
        type: "asset/resource", // Recurso nativo do Webpack 5 que substitui o file-loader
      },
    ],
  },
  plugins: [
    new ModuleFederationPlugin({
      // Nome global do seu MFE
      name: "bytebank",
      // Arquivo de manifesto que o Host irá buscar
      filename: "remoteEntry.js",
      // O que este MFE oferece para o mundo
      exposes: {
        // O alias './App' será usado pelo Host para importar o componente
        // O caminho './src/App' aponta para o seu componente principal
        "./App": "./src/App.tsx",
      },
      // Compartilha dependências para evitar duplicação no Host
      shared: {},
      library: { type: "module" },
    }),
    // Gera o index.html e injeta os scripts automaticamente
    new Dotenv(),
  ],
};
