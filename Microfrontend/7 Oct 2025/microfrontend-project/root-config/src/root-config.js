import { registerApplication, start } from "single-spa";

registerApplication({
  name: "@mf/home-app",
  app: () => System.import("@mf/home-app"),
  activeWhen: ["/"],
});

registerApplication({
  name: "@mf/about-app",
  app: () => System.import("@mf/about-app"),
  activeWhen: ["/about"],
});

start();
