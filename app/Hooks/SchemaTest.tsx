/**
 * Builds a Google Rich Results Test URL for a page URL; the default export returns null on error.
 * Input is percent-encoded with encodeURIComponent and sent as the url query parameter.
 * Pure string construction; the only side effect is console.error on failure.
 */

"use client";
function SchemaTextEncoder(originalURL: any) {
  try {
    // Step 1: Encode the original URL
    const encodedURL = encodeURIComponent(originalURL);

    // Step 2: Construct the LinkedIn inspection URL
    const linkedInInspectURL = `https://search.google.com/test/rich-results?url=${encodedURL}`;

    return linkedInInspectURL;
  } catch (error) {
    console.error("Error constructing LinkedIn inspection URL:", error);
    return null;
  }
}

export default SchemaTextEncoder;
