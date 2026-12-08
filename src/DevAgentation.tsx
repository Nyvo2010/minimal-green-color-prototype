import { Agentation } from "agentation";

/* Dev-only annotation toolbar: click any element, leave a note, then copy the
   structured feedback for an agent. A production build renders nothing. */
export function DevAgentation() {
  if (!import.meta.env.DEV) return null;
  return <Agentation />;
}
