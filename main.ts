// SPDX-License-Identifier: MIT
// One-Star Earth: An Alien's Verdict — a disappointed alien tourist's
// one-star review of planet Earth, written to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const review =
  "The local transport — wheeled metal boxes that queue for hours to move ten metres — ate my whole visit, and the complimentary gravity kept dropping my luggage. One star; I will not return.\n";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
