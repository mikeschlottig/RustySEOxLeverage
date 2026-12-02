/**
 * Truncates a string to maxLength characters and appends "..." when it is longer.
 * Default export useTruncation({ str, maxLength }) is a pure function, not a React hook, despite its name.
 */

type Truncation = {
  str: string;
  maxLength: number;
};

const useTruncation = ({ str, maxLength }: Truncation) => {
  if (str.length > maxLength) {
    return str.substring(0, maxLength) + "...";
  }
  return str;
};

export default useTruncation;
