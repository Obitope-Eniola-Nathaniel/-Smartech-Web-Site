import register from "./assets.json";

const preview = process.env.NEXT_PUBLIC_PREVIEW_UNAPPROVED === "1";

/** Address of a picture that may not be approved yet. Undefined means: do not show it. */
export function asset(id: Exclude<keyof typeof register, "_help">): string | undefined {
  if (register[id].status === "approved") return `/images/${id}.webp`;
  return preview ? `/pending/${id}.webp` : undefined;
}
