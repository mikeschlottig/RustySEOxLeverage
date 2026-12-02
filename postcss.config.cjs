/**
 * PostCSS config (CommonJS) that runs the Mantine preset and defines Mantine breakpoint variables.
 * Breakpoints for postcss-simple-vars: xs 36em, sm 48em, md 62em, lg 75em, xl 88em.
 * A second PostCSS config, postcss.config.mjs (Tailwind only), sits in the same folder.
 */

module.exports = {
  plugins: {
    "postcss-preset-mantine": {},
    "postcss-simple-vars": {
      variables: {
        "mantine-breakpoint-xs": "36em",
        "mantine-breakpoint-sm": "48em",
        "mantine-breakpoint-md": "62em",
        "mantine-breakpoint-lg": "75em",
        "mantine-breakpoint-xl": "88em",
      },
    },
  },
};
