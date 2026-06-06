import HtmlWebpackPlugin from "html-webpack-plugin";
import ModuleFederationPlugin from ("webpack").container.ModuleFederationPlugin;

module.exports = {
  mode: "development",
  devServer: {
    port: 3003,
  },
  plugins: [
    new ModuleFederationPlugin({
      name: "contentApp",
      filename: "remoteEntry.js",
      exposes: {
        "./Content": "./src/Content", // export Content component
      },
      shared: { react: { singleton: true }, "react-dom": { singleton: true } },
    }),
    new HtmlWebpackPlugin({
      template: "./public/index.html",
    }),
  ],
};
