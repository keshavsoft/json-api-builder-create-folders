import fs from "node:fs";
import path from "node:path";
import traversalFunc from "json-traversal-core";

function targetPath(outputRoot, key, parentPath) {
    const parentParts = parentPath === "" ? [] : parentPath.split(".");
    return path.join(outputRoot, ...parentParts, key);
}

function createFolders({ tree, outputRoot }) {
    traversalFunc(tree, (key, value, parentPath) => {
        if (value !== null && typeof value === "object" && !Array.isArray(value)) {
            fs.mkdirSync(targetPath(outputRoot, key, parentPath), { recursive: true });
        }
    });

    return { outputRoot };
};

export default createFolders;