import { resolve } from "node:path";
import { config as dotenvConfig } from "dotenv";
import { expand } from "dotenv-expand";

expand(
  dotenvConfig({
    path: resolve(process.cwd(), "../../.env"),
    quiet: true,
  })
);
