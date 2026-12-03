/** A chapter of the founder's writing: his Hindi with an English rendering alongside. */
export type Chapter = {
  id: string;
  /** Short Devanagari heading. */
  hindi: string;
  title: string;
  /** The founder's own words; one string per paragraph when there are several. */
  text: string | readonly string[];
  /** English rendering of `text`, paragraph for paragraph. */
  english: string | readonly string[];
};
