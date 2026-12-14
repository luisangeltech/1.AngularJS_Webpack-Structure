const path = require('node:path');

const sourceDirectory = path.resolve(__dirname, 'src');

module.exports = {
  entry: './src/app/app.module.js',
  output: {
    filename: 'bundle.js',
    path: path.resolve(__dirname, 'dist'),
    clean: true
  },
  devtool: 'source-map',
  devServer: {
    host: '127.0.0.1',
    port: 9000,
    allowedHosts: ['localhost'],
    static: {
      directory: sourceDirectory
    },
    devMiddleware: {
      publicPath: '/dist/'
    },
    compress: true,
    hot: true
  },
  module: {
    rules: [
      {
        test: /\.css$/i,
        use: ['style-loader', 'css-loader']
      },
      {
        test: /\.html$/i,
        type: 'asset/source'
      }
    ]
  }
};
