import test from "node:test";
import assert from "node:assert/strict";
import natural from "natural";
import * as utilities from "@radically-straightforward/utilities";
import { intern as $ } from "@radically-straightforward/utilities";

test("sleep()", async () => {
  const before = Temporal.Now.instant();
  await utilities.sleep(
    Temporal.Duration.from({ seconds: 1 }).total("millisecond"),
  );
  assert(1 <= before.until(Temporal.Now.instant()).total("seconds"));
});

test("PromiseWithResolvers()", async () => {
  const promiseWithResolvers = utilities.PromiseWithResolvers();
  promiseWithResolvers.resolve(undefined);
  await promiseWithResolvers.promise;
});

test("randomString()", () => {
  assert.match(utilities.randomString(), /^[a-z0-9]+$/);
});

test("log()", () => {
  utilities.log("EXAMPLE", "OF", "TAB-SEPARATED LOGGING");
});

test("JSONLinesTransformStream", async () => {
  {
    const reader = new Blob([
      `\n\n${JSON.stringify("hi")}\n${JSON.stringify({ hello: "world" })}\n`,
    ])
      .stream()
      .pipeThrough(new TextDecoderStream())
      .pipeThrough(new utilities.JSONLinesTransformStream())
      .getReader();
    assert.equal((await reader.read()).value, "hi");
    assert.deepEqual((await reader.read()).value, { hello: "world" });
    assert.equal((await reader.read()).value, undefined);
  }

  {
    const reader = new Blob([`\n\n${JSON.stringify("hi")}\n{\n`])
      .stream()
      .pipeThrough(new TextDecoderStream())
      .pipeThrough(new utilities.JSONLinesTransformStream())
      .getReader();
    assert.equal((await reader.read()).value, "hi");
    await assert.rejects(async () => {
      await reader.read();
    });
  }
});

test("capitalize()", () => {
  assert.equal(
    utilities.capitalize("leandro Facchinetti"),
    "Leandro Facchinetti",
  );
});

test("dedent()", () => {
  assert.equal(utilities.dedent``, "");
  const exampleOfInterpolatedString =
    "example of\n an interpolated string including a newline and indentation";
  assert.equal(
    utilities.dedent`
      Here is an

      ${exampleOfInterpolatedString}

      followed by some more text.
    `,
    "Here is an\n\nexample of\n an interpolated string including a newline and indentation\n\nfollowed by some more text.",
  );
});

test("formatDateTime()", () => {
  assert.equal(
    utilities.formatDateTime(
      Temporal.ZonedDateTime.from(
        "2026-10-22T15:25:11.520844971+01:00[Europe/Lisbon]",
      ),
    ),
    "2026-10-22 15:25",
  );
});

test("formatDate()", () => {
  assert.equal(
    utilities.formatDate(
      Temporal.ZonedDateTime.from(
        "2026-10-22T15:25:11.520844971+01:00[Europe/Lisbon]",
      ),
    ),
    "2026-10-22",
  );
});

test("formatTime()", () => {
  assert.equal(
    utilities.formatTime(
      Temporal.ZonedDateTime.from(
        "2026-10-22T15:25:11.520844971+01:00[Europe/Lisbon]",
      ),
    ),
    "15:25",
  );
});

test("zonedDateTimeToRelativeTimeFormat()", (context) => {
  context.mock.method(Temporal.Now, "zonedDateTimeISO", () =>
    Temporal.ZonedDateTime.from(
      "2026-10-22T15:25:11.520844971+01:00[Europe/Lisbon]",
    ),
  );
  assert.equal(
    utilities.zonedDateTimeToRelativeTimeFormat(
      Temporal.ZonedDateTime.from(
        "2026-10-22T15:25:11.520844971+01:00[Europe/Lisbon]",
      ),
    ),
    "just now",
  );
  assert.equal(
    utilities.zonedDateTimeToRelativeTimeFormat(
      Temporal.ZonedDateTime.from(
        "2026-10-22T15:23:11.520844971+01:00[Europe/Lisbon]",
      ),
    ),
    "just now",
  );
  assert.equal(
    utilities.zonedDateTimeToRelativeTimeFormat(
      Temporal.ZonedDateTime.from(
        "2026-10-22T15:28:11.520844971+01:00[Europe/Lisbon]",
      ),
    ),
    "just now",
  );
  assert.equal(
    utilities.zonedDateTimeToRelativeTimeFormat(
      Temporal.ZonedDateTime.from(
        "2026-10-22T15:20:11.520844971+01:00[Europe/Lisbon]",
      ),
    ),
    "5 minutes ago",
  );
  assert.equal(
    utilities.zonedDateTimeToRelativeTimeFormat(
      Temporal.ZonedDateTime.from(
        "2026-10-22T15:30:11.520844971+01:00[Europe/Lisbon]",
      ),
    ),
    "in 5 minutes",
  );
  assert.equal(
    utilities.zonedDateTimeToRelativeTimeFormat(
      Temporal.ZonedDateTime.from(
        "2026-10-22T13:25:11.520844971+01:00[Europe/Lisbon]",
      ),
    ),
    "2 hours ago",
  );
  assert.equal(
    utilities.zonedDateTimeToRelativeTimeFormat(
      Temporal.ZonedDateTime.from(
        "2026-10-22T17:25:11.520844971+01:00[Europe/Lisbon]",
      ),
    ),
    "in 2 hours",
  );
  assert.equal(
    utilities.zonedDateTimeToRelativeTimeFormat(
      Temporal.ZonedDateTime.from(
        "2026-10-21T15:25:11.520844971+01:00[Europe/Lisbon]",
      ),
    ),
    "yesterday",
  );
  assert.equal(
    utilities.zonedDateTimeToRelativeTimeFormat(
      Temporal.ZonedDateTime.from(
        "2026-10-23T15:25:11.520844971+01:00[Europe/Lisbon]",
      ),
    ),
    "tomorrow",
  );
  assert.equal(
    utilities.zonedDateTimeToRelativeTimeFormat(
      Temporal.ZonedDateTime.from(
        "2026-10-20T15:25:11.520844971+01:00[Europe/Lisbon]",
      ),
    ),
    "2 days ago",
  );
  assert.equal(
    utilities.zonedDateTimeToRelativeTimeFormat(
      Temporal.ZonedDateTime.from(
        "2026-10-24T15:25:11.520844971+01:00[Europe/Lisbon]",
      ),
    ),
    "in 2 days",
  );
  assert.equal(
    utilities.zonedDateTimeToRelativeTimeFormat(
      Temporal.ZonedDateTime.from(
        "2026-09-22T15:25:11.520844971+01:00[Europe/Lisbon]",
      ),
    ),
    "2026-09-22",
  );
  assert.equal(
    utilities.zonedDateTimeToRelativeTimeFormat(
      Temporal.ZonedDateTime.from(
        "2026-09-22T15:25:11.520844971+01:00[Europe/Lisbon]",
      ),
      { preposition: true },
    ),
    "on 2026-09-22",
  );
});

test("tokenize()", () => {
  assert.deepEqual(
    utilities.tokenize(
      "For my peanuts allergy peanut butter is sometimes used.",
      {
        stopWords: new Set(
          natural.stopwords.map((stopWord) =>
            utilities.normalizeToken(stopWord),
          ),
        ),
        stem: (token) => natural.PorterStemmer.stem(token),
      },
    ),
    [
      { token: "peanut", tokenIsStopWord: false, start: 7, end: 14 },
      { token: "allergi", tokenIsStopWord: false, start: 15, end: 22 },
      { token: "peanut", tokenIsStopWord: false, start: 23, end: 29 },
      { token: "butter", tokenIsStopWord: false, start: 30, end: 36 },
      { token: "sometim", tokenIsStopWord: false, start: 40, end: 49 },
      { token: "us", tokenIsStopWord: false, start: 50, end: 54 },
    ],
  );
});

test("normalizeToken()", () => {
  assert.equal(utilities.normalizeToken("ú HeLlo"), "u hello");
});

test("highlight()", () => {
  const stopWords = new Set(
    natural.stopwords.map((stopWord) => utilities.normalizeToken(stopWord)),
  );
  assert.equal(
    utilities.highlight(
      "For my peanuts allergy peanut butter is sometimes used.",
      new Set(
        utilities
          .tokenize("peanuts", {
            stopWords,
            stem: (token) => natural.PorterStemmer.stem(token),
          })
          .map((tokenWithPosition) => tokenWithPosition.token),
      ),
      { stopWords, stem: (token) => natural.PorterStemmer.stem(token) },
    ),
    `For my <span class="highlight">peanuts</span> allergy <span class="highlight">peanut</span> butter is sometimes used.`,
  );
  assert.equal(
    utilities.highlight(
      "Leandro Facchinetti",
      new Set(
        utilities
          .tokenize("lean")
          .map((tokenWithPosition) => tokenWithPosition.token),
      ),
      { prefix: true },
    ),
    `<span class="highlight">Leandro</span> Facchinetti`,
  );
});

test("snippet()", () => {
  const stopWords = new Set(
    natural.stopwords.map((stopWord) => utilities.normalizeToken(stopWord)),
  );
  assert.equal(
    utilities.snippet(
      utilities.dedent`
        Typically mixed in these languages the. Paste extracted from sugarcane or sugar beet was the genesis of contemporary. British brought western style pastry to the spouts mounted on sledges or wagons. Toss their pancakes as well liked by.

        Locally e g i aquatica. Hardness whiteness and gloss and.

        Extensively planted as ornamental trees by homeowners businesses and. Yh t ritarit poor knights once only a dessert.

        A shortbread base and was then only known. Pies of meat particularly beef chicken or turkey gravy and mixed vegetables potatoes. A level the name for an extended time to incorporate. Of soup beer bread and onions before they left for work in restaurants?

        For my peanuts allergy peanut butter is sometimes used.

        Is transformed from an inferior ovary i e one. They declined in popularity with the correct humidity. Christmas foods to be referred to as xoc l tl. Which part or all of them contain cocoa butter while maintaining.

        Potato was called morgenmete and the united states? Used oil in place of. These sandwiches were not as sweet fillings include.

        Granola mixed with achiote because. Has undergone multiple changes since then until. Made before making white chocolate they say. Confectionery recipes for them proliferated ' the.

        Outdoorsman horace kephart recommended it in central america. Chickpea flour and certain areas of the peter.

        Wan are the results two classic ways of manually tempering chocolate. Cost cocoa beans is ng g which is a. Croatian serbian and slovene pala. Km mi further south revealed that sweet potatoes have been identified from grinding. Rabanadas are a range of apple sauce depending on its consistency. Retail value rose percent latin?

        Ghee and tea aid the body it is the largest pies of the era. In turkey ak tma in areas of central europe formerly belonging to!
      `,
      new Set(
        utilities
          .tokenize("peanuts", {
            stopWords,
            stem: (token) => natural.PorterStemmer.stem(token),
          })
          .map((tokenWithPosition) => tokenWithPosition.token),
      ),
      { stopWords, stem: (token) => natural.PorterStemmer.stem(token) },
    ),
    `… work in restaurants?\n\nFor my <span class="highlight">peanuts</span> allergy <span class="highlight">peanut</span> butter is sometimes …`,
  );
  assert.equal(
    utilities.snippet(
      utilities.dedent`
        Typically mixed in these languages the. Paste extracted from sugarcane or sugar beet was the genesis of contemporary. British brought western style pastry to the spouts mounted on sledges or wagons. Toss their pancakes as well liked by.

        Locally e g i aquatica. Hardness whiteness and gloss and.

        Extensively planted as ornamental trees by homeowners businesses and. Yh t ritarit poor knights once only a dessert.

        A shortbread base and was then only known. Pies of meat particularly beef chicken or turkey gravy and mixed vegetables potatoes. A level the name for an extended time to incorporate. Of soup beer bread and onions before they left for work in restaurants?

        For my peanuts allergy peanut butter is sometimes used.

        Is transformed from an inferior ovary i e one. They declined in popularity with the correct humidity. Christmas foods to be referred to as xoc l tl. Which part or all of them contain cocoa butter while maintaining.

        Potato was called morgenmete and the united states? Used oil in place of. These sandwiches were not as sweet fillings include.

        Granola mixed with achiote because. Has undergone multiple changes since then until. Made before making white chocolate they say. Confectionery recipes for them proliferated ' the.

        Outdoorsman horace kephart recommended it in central america. Chickpea flour and certain areas of the peter.

        Wan are the results two classic ways of manually tempering chocolate. Cost cocoa beans is ng g which is a. Croatian serbian and slovene pala. Km mi further south revealed that sweet potatoes have been identified from grinding. Rabanadas are a range of apple sauce depending on its consistency. Retail value rose percent latin?

        Ghee and tea aid the body it is the largest pies of the era. In turkey ak tma in areas of central europe formerly belonging to!
      `,
      new Set(
        utilities
          .tokenize("pea", {
            stopWords,
            stem: (token) => natural.PorterStemmer.stem(token),
          })
          .map((tokenWithPosition) => tokenWithPosition.token),
      ),
      {
        prefix: true,
        stopWords,
        stem: (token) => natural.PorterStemmer.stem(token),
      },
    ),
    `… work in restaurants?\n\nFor my <span class="highlight">peanuts</span> allergy <span class="highlight">peanut</span> butter is sometimes …`,
  );
  assert.equal(
    utilities.snippet(
      utilities.dedent`
        Typically mixed in these languages the. Paste extracted from sugarcane or sugar beet was the genesis of contemporary. British brought western style pastry to the spouts mounted on sledges or wagons. Toss their pancakes as well liked by.

        Locally e g i aquatica. Hardness whiteness and gloss and.

        Extensively planted as ornamental trees by homeowners businesses and. Yh t ritarit poor knights once only a dessert.

        A shortbread base and was then only known. Pies of meat particularly beef chicken or turkey gravy and mixed vegetables potatoes. A level the name for an extended time to incorporate. Of soup beer bread and onions before they left for work in restaurants?

        For my peanuts allergy peanut butter is sometimes used.

        Is transformed from an inferior ovary i e one. They declined in popularity with the correct humidity. Christmas foods to be referred to as xoc l tl. Which part or all of them contain cocoa butter while maintaining.

        Potato was called morgenmete and the united states? Used oil in place of. These sandwiches were not as sweet fillings include.

        Granola mixed with achiote because. Has undergone multiple changes since then until. Made before making white chocolate they say. Confectionery recipes for them proliferated ' the.

        Outdoorsman horace kephart recommended it in central america. Chickpea flour and certain areas of the peter.

        Wan are the results two classic ways of manually tempering chocolate. Cost cocoa beans is ng g which is a. Croatian serbian and slovene pala. Km mi further south revealed that sweet potatoes have been identified from grinding. Rabanadas are a range of apple sauce depending on its consistency. Retail value rose percent latin?

        Ghee and tea aid the body it is the largest pies of the era. In turkey ak tma in areas of central europe formerly belonging to!
      `,
      new Set(
        utilities
          .tokenize("JavaScript", {
            stopWords,
            stem: (token) => natural.PorterStemmer.stem(token),
          })
          .map((tokenWithPosition) => tokenWithPosition.token),
      ),
      {
        prefix: true,
        stopWords,
        stem: (token) => natural.PorterStemmer.stem(token),
      },
    ),
    `Typically mixed in these languages the …`,
  );
});

test("reciprocalRankFusion()", () => {
  assert.deepEqual(
    utilities.reciprocalRankFusion(
      ["a", "b", "c"],
      ["b", "c", "d"],
      ["c", "d", "e"],
    ),
    ["c", "b", "d", "a", "e"],
  );
});

test("emailRegExp", () => {
  assert.match("leandro@leafac.com", utilities.emailRegExp);
  assert.doesNotMatch("leandro@leafac.c", utilities.emailRegExp);
  assert.doesNotMatch("leandro@localhost", utilities.emailRegExp);
  assert.doesNotMatch("leafac.com", utilities.emailRegExp);
  assert.doesNotMatch("'hello'@leafac.com", utilities.emailRegExp);
  assert.doesNotMatch("leandro@lea_fac.com", utilities.emailRegExp);
});

test("intern()", () => {
  // @ts-expect-error
  assert(([1] === [1]) === false);
  assert($([1]) === $([1]));
  assert($({ a: 1, b: 2 }) === $({ b: 2, a: 1 }));

  assert($([1]) !== $([2]));

  {
    const map = new Map<number[], number>();
    map.set([1], 1);
    map.set([1], 2);
    assert.equal(map.size, 2);
    assert.equal(map.get([1]), undefined);
  }

  {
    const map = new Map<utilities.Intern<number[]>, number>();
    map.set($([1]), 1);
    map.set($([1]), 2);
    assert.equal(map.size, 1);
    assert.equal(map.get($([1])), 2);
  }

  {
    const set = new Set<number[]>();
    set.add([1]);
    set.add([1]);
    assert.equal(set.size, 2);
    assert(set.has([1]) === false);
  }

  {
    const set = new Set<utilities.Intern<number[]>>();
    set.add($([1]));
    set.add($([1]));
    assert.equal(set.size, 1);
    assert(set.has($([1])));
  }

  assert.throws(() => {
    // @ts-expect-error
    $([1, {}]);
  });
  assert($([1, $({})]) === $([1, $({})]));

  assert.throws(() => {
    // @ts-expect-error
    $([1])[0] = 2;
  });
});

test(
  "setInterval()",
  {
    skip:
      process.stdin.isTTY && process.argv[2] === "setInterval()"
        ? false
        : `Run interactive test with ‘node ./build/index.test.mjs "setInterval()"’.`,
  },
  async () => {
    const interval = utilities.setInterval(
      {
        duration: Temporal.Duration.from({ seconds: 3 }).total("milliseconds"),
      },
      async () => {
        console.log("setInterval(): Running ‘function_’...");
        await utilities.sleep(
          Temporal.Duration.from({ seconds: 3 }).total("milliseconds"),
        );
        console.log("setInterval(): ...finished running ‘function_’.");
        if (Math.random() < 0.3)
          throw new Error(
            "There’s a 30% chance that the ‘function_’ results in error.",
          );
      },
    );
    process.on("SIGTSTP", () => {
      interval.run();
    });
    process.on("SIGINT", () => {
      interval.stop();
    });
    console.log(
      "setInterval(): Press ⌃Z to ‘interval.run()’ and ⌃C to ‘interval.stop()’...",
    );
  },
);

test("timeout()", async () => {
  await utilities.timeout(
    Temporal.Duration.from({ seconds: 5 }).total("milliseconds"),
    async () => {
      await utilities.sleep(
        Temporal.Duration.from({ seconds: 1 }).total("milliseconds"),
      );
      console.log("timeout(): Succeeded within the timeout.");
    },
  );
  await assert.rejects(async () => {
    await utilities.timeout(
      Temporal.Duration.from({ seconds: 5 }).total("milliseconds"),
      async () => {
        await utilities.sleep(
          Temporal.Duration.from({ seconds: 1 }).total("milliseconds"),
        );
        throw new Error("timeout(): Failed but didn’t timeout.");
      },
    );
  });
  await assert.rejects(async () => {
    await utilities.timeout(
      Temporal.Duration.from({ seconds: 1 }).total("milliseconds"),
      async () => {
        await utilities.sleep(
          Temporal.Duration.from({ seconds: 5 }).total("milliseconds"),
        );
        console.log("timeout(): Timed out but there isn’t a way to stop it.");
      },
    );
  });
});

test(
  "throttle()",
  {
    skip:
      process.stdin.isTTY && process.argv[2] === "throttle()"
        ? false
        : `Run interactive test with ‘node ./build/index.test.mjs "throttle()"’.`,
  },
  async () => {
    const throttledFunction = utilities.throttle(async () => {
      console.log("throttle(): Running ‘function_’...");
      await utilities.sleep(
        Temporal.Duration.from({ seconds: 3 }).total("milliseconds"),
      );
      console.log("throttle(): ...finished running ‘function_’.");
      if (Math.random() < 0.3)
        throw new Error(
          "There’s a 30% chance that the ‘function_’ results in error.",
        );
    });
    process.on("SIGTSTP", () => {
      throttledFunction();
    });
    console.log("throttle(): Press ⌃Z to run ‘function_’...");
    setInterval(() => {});
  },
);
