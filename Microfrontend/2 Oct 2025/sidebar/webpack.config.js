import HtmlWebpackPlugin from "html-webpack-plugin"
import ModuleFederationPlugin from ("webpack").container.ModuleFederationPlugin;

module.exports = {
  mode: "development",
  devServer: {
    port: 3002,
  },
  plugins: [
    new ModuleFederationPlugin({
      name: "sidebarApp",
      filename: "remoteEntry.js",
      exposes: {
        "./Sidebar": "./src/Sidebar", // export Sidebar component
      },
      shared: { react: { singleton: true }, "react-dom": { singleton: true } },
    }),
    new HtmlWebpackPlugin({
      template: "./public/index.html",
    }),
  ],
};
