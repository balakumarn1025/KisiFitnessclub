const path = require("path");

process.env.ESLINT_USE_FLAT_CONFIG = "false";
const eslintBin = path.join(
    path.dirname(require.resolve("eslint/package.json")),
    "bin",
    "eslint.js",
);
process.argv[1] = eslintBin;

require(eslintBin);
