import { solutionContentData as originalBatch } from "./solutionContentData";
import { solutionContentDataBatch1 } from "./solutionContentDataBatch1";
import { solutionContentDataBatch1b } from "./solutionContentDataBatch1b";
import { solutionContentDataBatch2a } from "./solutionContentDataBatch2a";
import { solutionContentDataBatch2b1 } from "./solutionContentDataBatch2b1";
import { solutionContentDataBatch2b2 } from "./solutionContentDataBatch2b2";
import type { GeneratedSolutionContent } from "./solutionContent";

/**
 * Combined hand-crafted content for all 97 solutions, merged from batches
 * written across several passes (kept as separate files to stay within
 * manageable file sizes while writing). This is the single map
 * generateSolutionContent() actually checks.
 */
export const allSolutionContentData: Record<string, GeneratedSolutionContent> = {
  ...originalBatch,
  ...solutionContentDataBatch1,
  ...solutionContentDataBatch1b,
  ...solutionContentDataBatch2a,
  ...solutionContentDataBatch2b1,
  ...solutionContentDataBatch2b2,
};
