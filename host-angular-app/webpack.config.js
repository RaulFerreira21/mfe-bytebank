// webpack.config.js
const { ModuleFederationPlugin } = require('webpack').container;
const deps = require('./package.json').dependencies;

module.exports = {
  output: {
    publicPath: 'auto', // 'auto' é a melhor opção para flexibilidade
  },
  optimization: {
    runtimeChunk: false,
  },
  plugins: [
    new ModuleFederationPlugin({
      // 1. Remotes: Lista os MFEs que este Host pode consumir.
      remotes: {
        // O nome 'bytebank' deve ser o mesmo 'name' definido no vite.config.ts.
        // A URL aponta para o servidor do MFE React.
        bytebank: 'bytebank@http://localhost:4201/remoteEntry.js',
      },

      // 2. Dependências Compartilhadas: O que o Host oferece para os remotes.
      // Como o MFE React é autossuficiente, só precisamos compartilhar as bibliotecas do Angular
      // para futuros MFEs em Angular.
      shared: {
        '@angular/core': { singleton: true, eager: true, requiredVersion: deps['@angular/core'] },
        '@angular/common': { singleton: true, eager: true, requiredVersion: deps['@angular/common'] },
        '@angular/router': { singleton: true, eager: true, requiredVersion: deps['@angular/router'] },
      },
    }),
  ],
};
