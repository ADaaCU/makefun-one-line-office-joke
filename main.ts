import { writeFileSync, mkdirSync } from "node:fs";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", "We installed a 'no-meeting Wednesday' and immediately scheduled a meeting to celebrate it.", "utf-8");

