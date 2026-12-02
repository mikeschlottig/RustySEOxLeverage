/**
 * Wrapper that renders the Microsoft Clarity dashboard tab (ClarityDashboard in MSCLarityTab).
 * No props or state; default export ClarityContainer.
 */

import ClartyDashboard from "./MSCLarityTab";

const ClarityContainer = () => {
  return (
    <div className="flex flex-col">
      <ClartyDashboard />
    </div>
  );
};

export default ClarityContainer;
