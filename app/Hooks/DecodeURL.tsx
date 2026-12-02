/**
 * Builds a LinkedIn Post Inspector URL for a page URL; the default export returns null on error.
 * Input is percent-encoded with encodeURIComponent and appended to linkedin.com/post-inspector/inspect/.
 * Pure string construction; the only side effect is console.error on failure.
 */

"use client";
function replaceDoubleSlash(originalURL: any) {
  try {
    // Step 1: Encode the original URL
    const encodedURL = encodeURIComponent(originalURL);

    // Step 2: Construct the LinkedIn inspection URL
    const linkedInInspectURL = `https://www.linkedin.com/post-inspector/inspect/${encodedURL}`;

    return linkedInInspectURL;
  } catch (error) {
    console.error("Error constructing LinkedIn inspection URL:", error);
    return null;
  }
}

export default replaceDoubleSlash;
