// The `typescript` package is the TypeScript 6 API used by typescript-eslint.
// Keep `npx tsc` on the native TypeScript 7 compiler installed as @typescript/native.
import { rmSync, symlinkSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const bin = join(dirname(fileURLToPath(import.meta.url)), "..", "node_modules", ".bin", "tsc");
rmSync(bin, { force: true });
symlinkSync(join("..", "@typescript", "native", "bin", "tsc"), bin);
