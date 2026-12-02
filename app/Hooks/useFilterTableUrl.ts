/**
 * Returns the items of a { url } array whose url equals the given url, or an empty array when none match.
 * Default export useFilterTableURL(arr, url) is a pure filter; despite the use prefix it is not a React hook.
 */

const useFilterTableURL = (arr: { url: string }[], url: string) => {
  if (!arr || arr.length === 0) return [];
  return arr.filter((item) => item.url === url);
};

export default useFilterTableURL;
