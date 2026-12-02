/**
 * Wrapper that renders GSCanalytics as the Google Search Console view.
 * No props. Imports KeywordAnalytics and KeywordTable but does not render them.
 */

// @ts-nocheck
import { GoCodescanCheckmark } from "react-icons/go";
import KeywordAnalytics from "../KwTracking/KeywordAnalytics";
import KeywordTable from "./GSCtable";
import GSCanalytics from "./GSCanalytics";

const GSCcontainer = () => {
  return <GSCanalytics />;
};

export default GSCcontainer;
