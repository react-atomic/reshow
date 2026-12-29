// CommonJS build only: turns a top-level `await import("x")` into `require("x")`.
// CommonJS has no top-level await, and require already runs in source order;
// the ES build keeps the await, which index.js needs under Bun.
module.exports = ({ types: t }) => ({
  name: "top-level-await-import-to-require",
  visitor: {
    AwaitExpression(path) {
      const arg = path.node.argument;
      if (!t.isImportExpression(arg) || path.getFunctionParent()) {
        return;
      }
      path.replaceWith(t.callExpression(t.identifier("require"), [arg.source]));
    },
  },
});
