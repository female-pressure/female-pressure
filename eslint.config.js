import nextPlugin from "@next/eslint-plugin-next"
import tseslint from "typescript-eslint"
import reactPlugin from "eslint-plugin-react"
// import neverthrowPlugin from "eslint-plugin-neverthrow"

export default [
  {
    files: ["*.js", "*.jsx", "*.ts", "*.tsx"],
  },
  ...tseslint.configs.recommended,
  {
    name: "react/jsx-runtime",
    plugins: {
      react: reactPlugin,
    },
    rules: reactPlugin.configs["jsx-runtime"].rules,
    settings: {
      react: {
        version: "detect",
      },
    },
  },
  {
    name: "next/core-web-vitals",
    plugins: {
      "@next/next": nextPlugin,
    },
    rules: {
      ...nextPlugin.configs.recommended.rules,
      ...nextPlugin.configs["core-web-vitals"].rules,
    },
  },
  //{
  //  name: "typescript-eslint/neverthrow",
  //  plugins: { neverthrow: neverthrowPlugin },
  //  rules: {
  //    "neverthrow/must-use-result": "error",
  //  },
  //},
  {
    name: "project-config",
    rules: {
      "no-console": 2,
      curly: "error",
    },
  },
]
