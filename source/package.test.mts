import test from "node:test";
import assert from "node:assert/strict";
import os from "node:os";
import path from "node:path";
import fs from "node:fs/promises";
import childProcess from "node:child_process";
import util from "node:util";

test(async () => {
  process.chdir(
    await fs.mkdtemp(
      path.join(
        os.tmpdir(),
        "radically-straightforward--package--test--source--",
      ),
    ),
  );
  const packageDirectory = process.cwd();
  await fs.mkdir("example-application");
  process.chdir("example-application");
  await fs.writeFile("package.json", `{}`);
  await fs.mkdir("build");
  await fs.writeFile(
    "build/index.mjs",
    `
console.log(
  JSON.stringify(
    {
      argv: process.argv,
      env: {
        PACKAGE: process.env.PACKAGE,
        EXAMPLE_PROGRAM: process.env.EXAMPLE_PROGRAM,
      },
    },
    undefined,
    2,
  ),
);
process.exit(1);
`,
  );
  await util.promisify(childProcess.execFile)("node", [
    path.join(import.meta.dirname, "package.mjs"),
  ]);
  process.chdir(
    await fs.mkdtemp(
      path.join(
        os.tmpdir(),
        "radically-straightforward--package--test--packaged--",
      ),
    ),
  );
  await fs.copyFile(
    path.join(
      packageDirectory,
      `example-application.${process.platform === "win32" ? "zip" : "tar.gz"}`,
    ),
    `example-application.${process.platform === "win32" ? "zip" : "tar.gz"}`,
  );
  await util.promisify(childProcess.execFile)("tar", [
    "-xzf",
    `example-application.${process.platform === "win32" ? "zip" : "tar.gz"}`,
  ]);
  const result = await util
    .promisify(childProcess.exec)(
      `${path.join(
        "./example-application/",
        `example-application${process.platform === "win32" ? ".cmd" : ""}`,
      )} examples of some extra command-line arguments`,
      { env: { ...process.env, EXAMPLE_PROGRAM: "true" } },
    )
    .catch((error) => error);
  const output = JSON.parse(result.stdout);
  assert.deepEqual(output.argv.slice(2), [
    "examples",
    "of",
    "some",
    "extra",
    "command-line",
    "arguments",
  ]);
  assert(output.env.PACKAGE.endsWith("_"));
  assert.equal(output.env.EXAMPLE_PROGRAM, "true");
  assert.equal(result.code, 1);
});
