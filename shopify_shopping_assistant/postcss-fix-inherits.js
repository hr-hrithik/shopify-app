// postcss-fix-inherits.js
module.exports = () => {
  return {
    postcssPlugin: "postcss-fix-inherits",
    AtRule: {
      property(atRule) {
        // Find and replace "inherits: false" with "inherits: true"
        atRule.nodes.forEach((node) => {
          if (
            node.type === "decl" &&
            node.prop === "inherits" &&
            node.value === "false"
          ) {
            node.value = "true";
          }
        });
      },
    },
  };
};

module.exports.postcss = true;
