/**
 * Placeholder word-cloud widget that renders a hardcoded word list through react-wordcloud.
 * No props. The words are a constant array (React = 50, JavaScript = 30).
 * Renders a 400px-tall container; the try/catch only guards JSX creation, not child render errors.
 */

import React from "react";
import WordCloud from "react-wordcloud";

const words = [
  { text: "React", value: 50 },
  { text: "JavaScript", value: 30 },
];

const WordCloudWidget = () => {
  try {
    return (
      <div style={{ height: 400, width: "100%" }}>
        <WordCloud words={words} />
      </div>
    );
  } catch (error) {
    console.error("WordCloud error:", error);
    return <div>Unable to render the word cloud at this time.</div>;
  }
};

export default WordCloudWidget;
