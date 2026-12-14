import type { CodePatch, SourceSpan } from './types.js';

/**
 * Computes 1-based line and column from a 0-based character offset.
 */
export function offsetToSpan(content: string, start: number, end: number): SourceSpan {
  const safeStart = Math.max(0, Math.min(start, content.length));
  const safeEnd = Math.max(safeStart, Math.min(end, content.length));

  let line = 1;
  let lastNewline = -1;
  for (let i = 0; i < safeStart; i++) {
    if (content.charCodeAt(i) === 10) {
      line++;
      lastNewline = i;
    }
  }
  const column = safeStart - lastNewline;
  return { start: safeStart, end: safeEnd, line, column };
}

/**
 * Applies non-overlapping patches safely from end-of-file to start-of-file.
 * Overlapping patches are skipped (first-by-start wins) to prevent source corruption.
 */
export function applyPatches(
  content: string,
  patches: CodePatch[]
): { updatedContent: string; applied: CodePatch[]; skipped: CodePatch[] } {
  if (patches.length === 0) {
    return { updatedContent: content, applied: [], skipped: [] };
  }

  // Sort ascending to detect overlaps cleanly
  const sortedAsc = [...patches].sort((a, b) => a.start - b.start || a.end - b.end);
  const nonOverlapping: CodePatch[] = [];
  const skipped: CodePatch[] = [];

  let lastEnd = -1;
  for (const patch of sortedAsc) {
    if (patch.start < 0 || patch.end > content.length || patch.start > patch.end) {
      skipped.push(patch);
      continue;
    }
    if (patch.start < lastEnd) {
      skipped.push(patch);
      continue;
    }
    nonOverlapping.push(patch);
    lastEnd = patch.end;
  }

  // Apply descending so earlier offsets remain valid
  let result = content;
  for (let i = nonOverlapping.length - 1; i >= 0; i--) {
    const p = nonOverlapping[i];
    result = result.slice(0, p.start) + p.replacement + result.slice(p.end);
  }

  return {
    updatedContent: result,
    applied: nonOverlapping,
    skipped,
  };
}
