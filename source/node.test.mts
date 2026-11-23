import test from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import timers from "node:timers/promises";
import childProcess from "node:child_process";
import * as node from "@radically-straightforward/node";

test(
  "exit()",
  {
    skip:
      process.stdin.isTTY && process.argv[2] === "exit()"
        ? false
        : `Run interactive test with ‘node ./build/index.test.mjs "exit()"’.`,
  },
  async () => {
    const server = http.createServer().listen(18000);
    process.once("gracefulTermination", () => {
      // If you comment the line below the application remains running for 10 seconds and then it is forcefully terminated.
      server.close();
    });
    console.log("exit(): Press ⌃C to continue...");
    process.once("gracefulTermination", () => {
      console.log("exit(): Starting...");
    });
    process.once("beforeExit", () => {
      console.log("exit(): Finished.");
    });
  },
);

test(
  "setInterval()",
  {
    skip:
      process.stdin.isTTY && process.argv[2] === "setInterval()"
        ? false
        : `Run interactive test with ‘node ./build/index.test.mjs "setInterval()"’.`,
  },
  async () => {
    for (let iteration = 0; iteration < 1000; iteration++) {
      const interval = node.setInterval(
        {
          duration: Temporal.Duration.from({ seconds: 3 }).total(
            "milliseconds",
          ),
        },
        () => {},
      );
      interval.stop();
      // If background jobs leak ‘process.once("gracefulTermination")’ event listeners, then we get a warning in the console.
    }

    const interval = node.setInterval(
      {
        duration: Temporal.Duration.from({ seconds: 3 }).total("milliseconds"),
      },
      async () => {
        console.log("setInterval(): Running ‘function_’...");
        await timers.setTimeout(
          Temporal.Duration.from({ seconds: 3 }).total("milliseconds"),
        );
        console.log("setInterval(): ...finished running ‘function_’.");
      },
    );
    process.on("SIGTSTP", () => {
      interval.run();
    });
    console.log(
      "setInterval(): Press ⌃Z to ‘interval.run()’ and ⌃C to ‘interval.stop()’...",
    );
  },
);

test(
  "childProcessKeepAlive()",
  {
    skip:
      process.stdin.isTTY && process.argv[2] === "childProcessKeepAlive()"
        ? false
        : `Run interactive test with ‘node ./build/index.test.mjs "childProcessKeepAlive()"’.`,
  },
  async () => {
    node.childProcessKeepAlive(() => {
      const childProcessInstance = childProcess.spawn(
        "node",
        ["--eval", `http.createServer().listen(18000)`],
        { stdio: "inherit" },
      );
      console.log(
        `childProcessKeepAlive(): Child process id: ${childProcessInstance.pid}`,
      );
      return childProcessInstance;
    });
  },
);
