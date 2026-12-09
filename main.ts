import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Kopi, a one-eared ginger, drags my left sandal to the bathroom door at 4:12 a.m., then eats the mint plant leaf by leaf while staring me down.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
