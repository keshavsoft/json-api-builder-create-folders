import fs from "node:fs";
import path from "node:path";
import traversalFunc from "json-traversal-core";

function resolvePaths(options = {}) {
    const clientRoot = path.resolve(options.clientRoot ?? process.cwd());
    const inputRoot = path.resolve(options.inputRoot ?? path.join(clientRoot, "input"));
    const outputRoot = path.resolve(options.outputRoot ?? path.join(clientRoot, "output"));
    const sourceRoot = path.resolve(options.sourceRoot ?? path.join(inputRoot, "source-of-truth"));
    const treePath = path.resolve(options.treePath ?? path.join(sourceRoot, "tree.json"));

    if (!fs.existsSync(treePath)) {
        throw new Error(`Tree definition not found: ${treePath}`);
    }

    const tree = JSON.parse(fs.readFileSync(treePath, "utf8"));
    return { outputRoot, tree };
}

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