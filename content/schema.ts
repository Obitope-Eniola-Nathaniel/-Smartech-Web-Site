import { z } from "zod";

// Zod would otherwise try to generate code at run time, which the Content Security Policy forbids.
z.config({ jitless: true });

export { z };
