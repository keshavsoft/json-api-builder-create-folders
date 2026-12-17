import test from "node:test";
import fs from "node:fs";
import path from "node:path";

import tree from "./tree.json" with {type: "json"};
import createFolders from "../../src/index.js";

test("V3 creates the folder tree from json-api-builder-input V1", () => {
    const outputRoot = path.resolve("test/v4/output");
    fs.mkdirSync(outputRoot, { recursive: true });

    try {
        const result = createFolders({
            tree,
            outputRoot
        });
    } finally {
        // fs.rmSync(outputRoot, { recursive: true, force: true });
    }
});
