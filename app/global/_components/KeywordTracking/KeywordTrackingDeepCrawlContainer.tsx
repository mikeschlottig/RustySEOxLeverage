/**
 * Keyword-tracking container: stats widgets above the deep-crawl keywords table.
 * Imports StatsWidgets from ./KeywordTrackingWidgets and KeywordsTableDeep from ./KeywordTrackingDeepTable.
 * Exports default `KeywordTrackingDeepCrawlContainer`; no props or state. `@ts-nocheck` disables type checking.
 */

// @ts-nocheck
import { KeywordsTableDeep } from "./KeywordTrackingDeepTable";
import { StatsWidgets } from "./KeywordTrackingWidgets";

const KeywordTrackingDeepCrawlContainer = () => {
  return (
    <section className="px-2 h-10 mt-1">
      <StatsWidgets />
      <KeywordsTableDeep />
    </section>
  );
};

export default KeywordTrackingDeepCrawlContainer;
