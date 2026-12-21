export function toTitleCase(string: string | null | undefined) {
  if (!string) return "";
  const firstLetterRegex = new RegExp(/(?<=^|[ _])\w/, "g");
  return string.replace(firstLetterRegex, (context) => context.toUpperCase());
}
