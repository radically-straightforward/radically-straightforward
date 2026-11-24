import test from "node:test";
import assert from "node:assert";
import path from "node:path";
import childProcess from "node:child_process";
import util from "node:util";

test(async () => {
  assert(
    (
      await util.promisify(childProcess.execFile)(
        path.join(import.meta.dirname, "../node_modules/.bin/caddy"),
        ["version"],
      )
    ).stdout.startsWith("v"),
  );
  await util.promisify(childProcess.execFile)("node", [
    path.join(import.meta.dirname, "caddy--install.mts"),
    "uninstall",
  ]);
  await assert.rejects(async () => {
    await util.promisify(childProcess.execFile)(
      path.join(import.meta.dirname, "../node_modules/.bin/caddy"),
      ["version"],
    );
  });
  await util.promisify(childProcess.execFile)("node", [
    path.join(import.meta.dirname, "caddy--install.mts"),
    "install",
  ]);
  assert(
    (
      await util.promisify(childProcess.execFile)(
        path.join(import.meta.dirname, "../node_modules/.bin/caddy"),
        ["version"],
      )
    ).stdout.startsWith("v"),
  );
});
