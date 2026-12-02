/**
 * Floating section that mounts the KeywordSearch component in an absolutely positioned container.
 * Visibility is local state (`visibility`, initially true); nothing in this file calls its setter.
 * Exports default `KeywordSerp`.
 */

import { useState } from "react";
import { motion } from "framer-motion";
import KeywordSearch from "./KeywordSearpSearch";

const KeywordSerp = () => {
  const [visibility, setVisibility] = useState(true);

  return (
    <section
      // drag
      className={`${visibility ? "block relative" : "hidden"} absolute bottom-1 z-[50] h-fit`}
    >
      <KeywordSearch />
    </section>
  );
};

export default KeywordSerp;
