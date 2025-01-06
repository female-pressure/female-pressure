import nextPlugin from "@next/eslint-plugin-next"
import tseslint from "typescript-eslint"
import reactPlugin from "eslint-plugin-react"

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
  {
    name: "project-config",
    rules: {
      "no-console": 2,
    },
  },
]
