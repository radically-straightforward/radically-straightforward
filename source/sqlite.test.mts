import test from "node:test";
import assert from "node:assert/strict";
import timers from "node:timers/promises";
import * as utilities from "@radically-straightforward/utilities";
import * as node from "@radically-straightforward/node";
import sql, { Database } from "@radically-straightforward/sqlite";
import * as sqliteVec from "sqlite-vec";

test("Database", async () => {
  const database = new Database(":memory:");

  database.loadExtension(sqliteVec.getLoadablePath());

  assert.equal(
    typeof database.get<{ version: string }>(
      sql`
        select vec_version() as "version";
      `,
    )!.version,
    "string",
  );

  for (let iteration = 0; iteration < 3; iteration++)
    await database.migrate(
      sql`
        create table "users" (
          "id" integer primary key autoincrement,
          "name" text not null
        ) strict;
      `,

      async () => {
        database.run(
          sql`
            insert into "users" ("name") values (${"Leandro Facchinetti"});
          `,
        );
      },
    );

  assert.deepEqual(
    {
      ...database.get<{ id: number; name: string }>(
        sql`
        select "id", "name" from "users" where "id" = 1;
      `,
      ),
    },
    { id: 1, name: "Leandro Facchinetti" },
  );

  assert.equal(
    database.get<{ id: number; name: string }>(
      sql`
        select "id", "name" from "users" where "id" = 500;
      `,
    ),
    undefined,
  );

  assert.deepEqual(
    database
      .all<{ id: number; name: string }>(
        sql`
        select "id", "name" from "users" order by "id" asc;
      `,
      )
      .map((row) => ({ ...row })),
    [{ id: 1, name: "Leandro Facchinetti" }],
  );

  assert.deepEqual(
    [
      ...database.iterate<{ id: number; name: string }>(
        sql`
          select "id", "name" from "users" order by "id" asc;
        `,
      ),
    ].map((row) => ({ ...row })),
    [{ id: 1, name: "Leandro Facchinetti" }],
  );

  assert.throws(() => {
    database.transaction<void>(() => {
      database.run(
        sql`
          insert into "users" ("name") values (${"Scott Smith"});
        `,
      );
      throw new Error();
    });
  });
  assert.equal(
    database.get<{ id: number; name: string }>(
      sql`
        select "id", "name" from "users" where "name" = ${"Scott Smith"};
      `,
    ),
    undefined,
  );

  database.cacheSize = 3;
  assert.equal(
    database.cache("1", () => "1"),
    "1",
  );
  await utilities.sleep(10);
  assert.equal(
    database.cache("2", () => "2"),
    "2",
  );
  await utilities.sleep(10);
  assert.equal(
    database.cache("3", () => "3"),
    "3",
  );
  await utilities.sleep(10);
  assert.equal(
    database.cache("1", () => {
      throw new Error();
    }),
    "1",
  );
  await utilities.sleep(10);
  assert.equal(
    database.cache("4", () => "4"),
    "4",
  );
  await utilities.sleep(10);
  assert.equal(
    database.cache("2", () => "a new 2"),
    "a new 2",
  );

  database.run(
    sql`
      delete from "_cache";
    `,
  );
  assert.equal(await database.cacheAsync("1", () => "1"), "1");
  await utilities.sleep(10);
  assert.equal(await database.cacheAsync("2", () => "2"), "2");
  await utilities.sleep(10);
  assert.equal(await database.cacheAsync("3", () => "3"), "3");
  await utilities.sleep(10);
  assert.equal(
    await database.cacheAsync("1", () => {
      throw new Error();
    }),
    "1",
  );
  await utilities.sleep(10);
  assert.equal(await database.cacheAsync("4", () => "4"), "4");
  await utilities.sleep(10);
  assert.equal(await database.cacheAsync("2", () => "a new 2"), "a new 2");

  assert.deepEqual(
    sql`
      select "id", "name"
      from "users"
      where
        "name" = ${"Leandro Facchinetti"}
        ${sql`and "age" = ${35}`};
    `,
    {
      source: `
      select "id", "name"
      from "users"
      where
        "name" = ?
        and "age" = ?;
    `,
      parameters: ["Leandro Facchinetti", 35],
    },
  );
});

test(
  "backgroundJobWorker()",
  {
    skip:
      process.stdin.isTTY && process.argv[2] === "backgroundJobWorker()"
        ? false
        : `Run interactive test with ‘node ./build/index.test.mjs "backgroundJobWorker()"’.`,
  },
  async () => {
    const database = await new Database(":memory:").migrate();

    database.backgroundJob({ type: "aJobWithNoWorker" });

    database.run(
      sql`
        insert into "_backgroundJobs" (
          "type",
          "startAt",
          "startedAt",
          "retries",
          "parameters"
        )
        values (
          ${"aJobWhichWasLeftBehind"},
          ${Temporal.Now.instant().subtract({ minutes: 20 }).toString()},
          ${Temporal.Now.instant().subtract({ minutes: 15 }).toString()},
          ${0},
          ${JSON.stringify(null)}
        );
      `,
    );
    database.backgroundJobWorker({ type: "aJobWhichWasLeftBehind" }, () => {});

    console.log("backgroundJobWorker(): Press ⌃Z to continue...");
    await new Promise((resolve) => process.once("SIGTSTP", resolve));

    database.backgroundJobWorker(
      {
        type: "aJobWhichTimesOut",
        timeout: Temporal.Duration.from({ seconds: 1 }).total("milliseconds"),
        retries: 2,
      },
      async () => {
        await timers.setTimeout(
          Temporal.Duration.from({ seconds: 5 }).total("milliseconds"),
        );
      },
    );
    database.backgroundJob({
      type: "aJobWhichTimesOut",
      parameters: { name: "Leandro" },
    });

    console.log("backgroundJobWorker(): Press ⌃Z to continue...");
    await new Promise((resolve) => process.once("SIGTSTP", resolve));

    database.backgroundJobWorker(
      {
        type: "aJobWhichThrowsAnException",
        retryIn: Temporal.Duration.from({ seconds: 1 }).total("milliseconds"),
        retries: 2,
      },
      async () => {
        throw new Error("AN ERROR");
      },
    );
    database.backgroundJob({
      type: "aJobWhichThrowsAnException",
      parameters: { name: "Leandro" },
    });

    console.log("backgroundJobWorker(): Press ⌃Z to continue...");
    await new Promise((resolve) => process.once("SIGTSTP", resolve));

    node.exit();
  },
);

test(
  "scheduledBackgroundJobWorker()",
  {
    skip:
      process.stdin.isTTY &&
      process.argv[2] === "scheduledBackgroundJobWorker()"
        ? false
        : `Run interactive test with ‘node ./build/index.test.mjs "scheduledBackgroundJobWorker()"’.`,
  },
  async () => {
    const database = await new Database(":memory:").migrate();

    database.scheduledBackgroundJobWorker(
      { type: "test", schedule: "@minutely" },
      (scheduling) => {
        console.log(
          `scheduledBackgroundJobWorker(): ${JSON.stringify(scheduling)}`,
        );
      },
    );
  },
);
