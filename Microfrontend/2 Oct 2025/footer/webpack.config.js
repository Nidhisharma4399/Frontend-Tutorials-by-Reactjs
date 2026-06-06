import HtmlWebpackPlugin from "html-webpack-plugin";
import ModuleFederationPlugin from("webpack").container.ModuleFederationPlugin;

module.exports = {
  mode: "development",
  devServer: {
    port: 3004,
  },
  plugins: [
    new ModuleFederationPlugin({
      name: "footerApp",
      filename: "remoteEntry.js",
      exposes: {
        "./Footer": "./src/Footer", // export Footer component
      },
      shared: { react: { singleton: true }, "react-dom": { singleton: true } },
    }),
    new HtmlWebpackPlugin({
      template: "./public/index.html",
    }),
  ],
};
