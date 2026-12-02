/**
 * Filters crawl items down to those whose `status_code` equals the requested code.
 * Default export useResponseCodes(crawlData, code): returns the filtered array, or undefined if crawlData is nullish.
 * Pure function; no store, network or storage access.
 */

// @ts-nocheck
const useResponseCodes = (crawlData, code) => {
  const statusCodes = crawlData?.filter((item) => item?.status_code === code);
  return statusCodes;
};

export default useResponseCodes;
