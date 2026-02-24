import { NodeJSON } from "@/lib/types/types";

export const extractImageSrc = (nodes?: NodeJSON[]): string[] => {
  if (!nodes) return [];
  let result: string[] = [];
  for (const node of nodes) {
    if (node.type === "image" && node.attrs?.src) {
      result.push(node.attrs.src);
    }
    if (node.content) {
      result = result.concat(extractImageSrc(node.content));
    }
  }
  return result;
};
