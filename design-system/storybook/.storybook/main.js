const raiz = new URL("../../../", import.meta.url).pathname;

export default {
  stories: ["../stories/**/*.stories.js"],
  addons: ["@storybook/addon-docs", "@storybook/addon-a11y"],
  framework: "@storybook/html-vite",
  core: { disableTelemetry: true },
  // Las fotos, iconos y fichas son los mismos archivos que publica la web.
  staticDirs: [
    { from: "../../../assets", to: "/assets" },
    { from: "../../../casos.json", to: "/casos.json" }
  ],
  viteFinal: (config) => {
    config.server = { ...config.server, fs: { allow: [raiz] } };
    return config;
  }
};
