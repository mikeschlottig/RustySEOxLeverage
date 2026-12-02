/**
 * Top half of the topic-modeling sidebar: a Mantine tab strip (Domain, Improvements, Task, boo) with no panels.
 * Duplicates the tab list in BottomContainer.tsx; no state or side effects.
 */

import { Tabs } from "@mantine/core";

const TopContainer = () => {
  return (
    <div>
      <Tabs defaultValue="first" className="overflow-auto">
        <Tabs.List justify="center" className="dark:text-white text-xs">
          <Tabs.Tab value="first">Domain</Tabs.Tab>
          <Tabs.Tab value="third">Improvements</Tabs.Tab>
          <Tabs.Tab value="fourth">Task</Tabs.Tab>
          <Tabs.Tab value="fifth">boo</Tabs.Tab>
        </Tabs.List>
      </Tabs>
    </div>
  );
};

export default TopContainer;
