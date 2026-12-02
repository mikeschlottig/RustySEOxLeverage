/**
 * Wrapper that renders the TopicModeling tool inside a plain div.
 * Exports default `TopicModelingContainer`; takes no props and holds no state.
 */

import TopicModeling from "./components/TopicModeling";

const TopicModelingContainer = () => {
  return (
    <div>
      <TopicModeling />
    </div>
  );
};

export default TopicModelingContainer;
