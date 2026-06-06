import { registerApplication, start } from "single-spa";

registerApplication({
  name: "@mfe/nav",
  app: () => System.import("@mfe/nav"),
  activeWhen: ["/"]
});

registerApplication({
  name: "@mfe/home",
  app: () => System.import("@mfe/home"),
  activeWhen: ["/home"]
});

registerApplication({
  name: "@mfe/about",
  app: () => System.import("@mfe/about"),
  activeWhen: ["/about"]
});

start();
