/**
 * PostCSS config (ES module) that loads the Tailwind CSS plugin.
 * A second PostCSS config, postcss.config.cjs (Mantine preset), sits in the same folder with a different plugin set.
 */

/** @type {import('postcss-load-config').Config} */
const config = {
  plugins: {
    tailwindcss: {},
  },
};

export default config;
