import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import { v1 as inputV1 } from "json-api-builder-input";
import createFolders from "../../src/index.js";

test("V3 creates the folder tree from json-api-builder-input V1", () => {
    assert.equal(inputV1.version, "v1");
    assert.ok(fs.existsSync(inputV1.treeConfigPath), "V1 tree.json must exist");
    assert.ok(fs.existsSync(inputV1.apiConfigPath), "V1 api.json must exist");

    const tree = JSON.parse(fs.readFileSync(inputV1.treeConfigPath, "utf8"));
    // const outputRoot = fs.mkdtempSync(path.join(os.tmpdir(), "create-folders-v3-"));

    const outputRoot = path.resolve("test/v3/output");
    fs.mkdirSync(outputRoot, { recursive: true });

    try {
        const result = createFolders({ tree, outputRoot });

        assert.equal(result.outputRoot, outputRoot);
        assert.ok(fs.statSync(path.join(outputRoot, "api")).isDirectory());
        assert.ok(fs.statSync(path.join(outputRoot, "api", "v1")).isDirectory());
        assert.ok(fs.statSync(path.join(outputRoot, "api", "v1", "clinics")).isDirectory());
    } finally {
        // fs.rmSync(outputRoot, { recursive: true, force: true });
    }
});
