module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addShortcode("buildVersion", () => `${Date.now()}`);
  eleventyConfig.addPassthroughCopy({
    "node_modules/@webtui/css/dist": "assets/webtui",
  });
  eleventyConfig.addPassthroughCopy({
    "node_modules/@webtui/theme-catppuccin/dist": "assets/webtui-catppuccin",
  });
  eleventyConfig.addFilter("isoDate", (dateObj) => {
  return new Date(dateObj).toISOString().slice(0, 10);
});
  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
    },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
};