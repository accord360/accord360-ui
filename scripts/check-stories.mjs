import ts from "typescript";
import assert from "node:assert/strict";
import { readdirSync, readFileSync, existsSync } from "node:fs";
let count = 0;
for (const dir of ["src/components", "src/components/ui"])
  for (const file of readdirSync(dir).filter((f) => f.endsWith(".tsx"))) {
    const source = ts.createSourceFile(
      file,
      readFileSync(dir + "/" + file, "utf8"),
      ts.ScriptTarget.Latest,
      true,
      ts.ScriptKind.TSX,
    );
    const names = new Set();
    for (const node of source.statements) {
      if (
        ts.isExportDeclaration(node) &&
        node.exportClause &&
        ts.isNamedExports(node.exportClause)
      )
        for (const e of node.exportClause.elements)
          if (/^[A-Z]/.test(e.name.text)) names.add(e.name.text);
      const exported = node.modifiers?.some(
        (m) => m.kind === ts.SyntaxKind.ExportKeyword,
      );
      if (
        exported &&
        ts.isFunctionDeclaration(node) &&
        node.name &&
        /^[A-Z]/.test(node.name.text)
      )
        names.add(node.name.text);
      if (exported && ts.isVariableStatement(node))
        for (const decl of node.declarationList.declarations)
          if (
            ts.isIdentifier(decl.name) &&
            /^[A-Z]/.test(decl.name.text) &&
            !(decl.initializer && ts.isIdentifier(decl.initializer))
          )
            names.add(decl.name.text);
    }
    for (const name of names) {
      const folder = dir.replace("src/components", "src/stories/components");
      assert(
        existsSync(folder + "/" + name + ".stories.tsx"),
        "Missing mirrored component story: " + folder + "/" + name,
      );
      count++;
    }
  }
for (const dir of ["src/components", "src/components/ui"])
  assert(
    !readdirSync(dir).some((f) => f.endsWith(".stories.tsx")),
    "Stories must stay outside implementation folders",
  );
console.log(
  count + " canonical component stories verified in the mirrored stories tree",
);
