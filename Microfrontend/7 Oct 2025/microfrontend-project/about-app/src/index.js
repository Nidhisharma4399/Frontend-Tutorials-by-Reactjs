import React from "react";
import ReactDOM from "react-dom";
import App from "./App";

const root = document.getElementById("home-root") || document.createElement("div");
root.id = "home-root";
document.body.appendChild(root);

export const bootstrap = async () => {};
export const mount = async () => {
  ReactDOM.render(<App />, root);
};
export const unmount = async () => {
  ReactDOM.unmountComponentAtNode(root);
};
