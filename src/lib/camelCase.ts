// a column name as the app spells the same key: first_name -> firstName. the
// app's keys are plain camelCase of the column (see AGENTS.md, naming), so a
// column the database names in an error translates to the form field directly.
export const camelCase = (column: string) =>
  column.replace(/_([a-z0-9])/g, (_, letter: string) => letter.toUpperCase())
