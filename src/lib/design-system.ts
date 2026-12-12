export const DS_CONTAINER = "mx-auto w-full max-w-[1280px] px-4 md:px-6 xl:px-8";
export const DS_SECTION = "py-10 md:py-14 lg:py-16";
export const DS_CASE_GRID =
  "grid grid-cols-1 items-stretch gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3";

/**
 * Formats a project metric badge so figures always carry meaningful units in isolation
 * (e.g., "97K" + "Tickets Analyzed" -> "97K tickets", "$11.2M" + "Net Revenue" -> "$11.2M net revenue").
 */
export function formatCardMetricBadge(
  metric?: { label?: string | null; value?: string | null } | null,
): string | null {
  const rawValue = metric?.value?.trim();
  if (!rawValue) return null;

  const rawLabel = metric?.label?.trim();
  if (!rawLabel) return rawValue;

  // If the value already includes a multi-letter unit word (e.g., "97K tickets", "40+ hrs/mo"), keep it.
  if (/[a-z]{3,}/i.test(rawValue)) {
    return rawValue;
  }

  // Extract a concise, readable unit/descriptor from the label.
  const cleanedLabel = rawLabel
    .replace(/\b(total|analyzed|analysed|tracked|processed|overall|number of)\b/gi, "")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();

  const unit = cleanedLabel || rawLabel.toLowerCase();
  return `${rawValue} ${unit}`;
}
