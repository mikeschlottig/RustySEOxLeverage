/**
 * Column widths, alignments and header labels for the Links table.
 * Exports initialColumnWidths, initialColumnAlignments and headerTitles, each with 8 entries.
 * Positional comments and headerTitles order do not line up (for example, index 2 is "URL" in the comments and "Rel" in headerTitles).
 */

// Column configurations
export const initialColumnWidths = [
  "60px", // ID
  "150px", // Anchor
  "150px", // URL
  "600px", // Rel
  "100px", // Title
  "100px", // Target
  "100px", // Status Code
  "320px", // Page
];

export const initialColumnAlignments = [
  "center", // ID
  "left", // Anchor
  "left", // URL
  "left", // Rel
  "left", // Title
  "left", // Target
  "center", // Status Code
  "left", // Status Code
];

export const headerTitles = [
  "ID",
  "Anchor Text",
  "Rel",
  "Link",
  "Title",
  "Target",
  "Status Code",
  "Page",
];
