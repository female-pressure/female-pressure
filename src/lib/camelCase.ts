// app keys are plain camelCase of their column (AGENTS.md), so a column named
// in a database error maps straight to the form field
export const camelCase = (column: string) =>
  column.replace(/_([a-z0-9])/g, (_, letter: string) => letter.toUpperCase())
