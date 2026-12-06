import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, relative, resolve } from "node:path";
execFileSync("pnpm", ["exec", "shadcn", "add", ...process.argv.slice(2)], {
  stdio: "inherit",
});
for (const file of readdirSync("src/components/ui"))
  if (file.endsWith(".tsx")) {
    const path = "src/components/ui/" + file;
    let source = readFileSync(path, "utf8").replaceAll(
      'from "cn"',
      'from "../../lib/utils.js"',
    );
    source = source.replace(/from ["']@\/([^"']+)["']/g, (_, target) => {
      let local = relative(dirname(path), resolve("src", target)).replaceAll(
        "\\",
        "/",
      );
      if (!local.startsWith(".")) local = "./" + local;
      return 'from "' + local.replace(/\.(tsx?|jsx?)$/, "") + '.js"';
    });
    writeFileSync(path, source);
  }
if (JSON.parse(readFileSync("package.json", "utf8")).dependencies?.cn)
  execFileSync("pnpm", ["remove", "cn"], { stdio: "inherit" });
