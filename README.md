# Radically Straightforward

**🛠️ A cohesive toolkit for building web applications**

## Installation

```console
$ npm install radically-straightforward
```

## Overview

Radically Straightforward is a collection of tools that support many tasks in web development, from querying the database, to updating pages in real-time, to packaging the application for distribution, and everything in between.

The guiding principle that brings Radically Straightforward together is that things should be as straightforward to understand as possible. Not always **easy**, not always **simple**, but **straightforward**.

Radically Straightforward was born from tools that I developed for [Courselore](https://courselore.org/), a communication platform for instructors and students in university courses.

I wanted undergraduate students to be able to understand the codebase and contribute to it as fast as possible. I’m happy to report that I realized this vision with Radically Straightforward—the feedback from students has been overwhelmingly positive.

At the same time, Courselore is a real-world application, going way beyond a toy project for pedagogical purposes.

For many tasks in web development I could find tools that would strike a great balance between being straightforward to understand and ready for real-world use. In those cases, what Radically Straightforward brings to the table is curating these tools and making them work great together.

But for some tasks in web development I could **not** find tools that were straightforward to use. Not really. So I took the **radical** approach of building them.

Radically Straightforward has been refined for over 5 years, and it has reached a point in which it’s mature.

I have used it to develop [web applications](https://github.com/leafac/kill-the-newsletter/), [desktop applications built on web technologies](https://github.com/leafac/le-draw), and [static web pages](https://github.com/leafac/le-strument).

It’s an excellent fit for solo developers and small teams. Coding agents work great with it as well, because Radically Straightforward sticks to the basics of HTML, CSS, and JavaScript as much as possible.

## Development

Setup your development machine to work on a project that uses Radically Straightforward.

> **If you get stuck, please [open an issue](<https://github.com/radically-straightforward/radically-straightforward/issues/new?title=Issue%20in%20Development&body=**What%20did%20you%20try%20to%20do?**%0A%0A**What%20did%20you%20expect%20to%20happen?**%0A%0A**What%20really%20happened?**%0A%0A**What%20error%20messages%20(if%20any)%20did%20you%20run%20into?**%0A%0A**Please%20provide%20as%20much%20relevant%20context%20as%20possible%20(operating%20system,%20browser,%20and%20so%20forth):**>).**

1. Install the tools you need to work on Radically Straightforward applications:

   **Windows**

   Install [Chocolatey](https://chocolatey.org) and the following packages:

   ```console
   > choco install nodejs visualstudio2022-workload-vctools python git vscode
   ```

   **macOS**

   Install [Homebrew](https://brew.sh) and the following packages:

   ```console
   $ brew install node git visual-studio-code
   ```

   **Ubuntu**

   Install [Homebrew on Linux](https://docs.brew.sh/Homebrew-on-Linux) and the following packages:

   ```console
   $ brew install node git
   $ sudo snap install code --classic
   ```

   ***

   > **[Node.js](https://nodejs.org/):** A tool that allows you to run [JavaScript](https://javascript.info/), in which Radically Straightforward applications are written.
   >
   > **[Git](https://git-scm.com/):** A tool that allows you to manage the changes you make to the project that uses Radically Straightforward.
   >
   > **[Visual Studio Code](https://code.visualstudio.com/):** A text editor and terminal.

2. Setup Git:

   ```console
   $ git config --global user.name "YOUR NAME"
   $ git config --global user.email "YOUR-EMAIL@EXAMPLE.COM"
   $ git config --global init.defaultBranch main
   ```

3. [Create a GitHub account](https://github.com/signup) and [setup SSH keys](https://docs.github.com/en/authentication/connecting-to-github-with-ssh).

4. Install the following Visual Studio Code extensions:

   - **[ES6 String HTML](https://marketplace.visualstudio.com/items?itemName=Tobermory.es6-string-html):** Syntax highlighting for SQL, HTML, CSS, and browser JavaScript as tagged templates.
   - **[Prettier - Code formatter](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode):** Integration with [Prettier](https://prettier.io), the code formatter used by Radically Straightforward applications.

5. Clone the codebase, install the dependencies, and run the application:

   ```console
   $ git clone git@github.com:EXAMPLE-ORGANIZATION/EXAMPLE-APPLICATION.git
   $ cd EXAMPLE-APPLICATION/
   $ npm install
   $ npm start
   ```

   Visit <https://localhost>.

## Deployment

Install a project that uses Radically Straightforward on your server.

> **If you get stuck, please [open an issue](<https://github.com/radically-straightforward/radically-straightforward/issues/new?title=Issue%20in%20Deployment&body=**What%20did%20you%20try%20to%20do?**%0A%0A**What%20did%20you%20expect%20to%20happen?**%0A%0A**What%20really%20happened?**%0A%0A**What%20error%20messages%20(if%20any)%20did%20you%20run%20into?**%0A%0A**Please%20provide%20as%20much%20relevant%20context%20as%20possible%20(operating%20system,%20browser,%20and%20so%20forth):**>).**

### Requisites

- A server. If you don’t have one, we recommend renting one from [Hetzner](https://www.hetzner.com/), which we use for our applications.
- A domain. If you don’t have one, we recommend registering one from [Namecheap](https://www.namecheap.com/), which we use for our applications.

### Installation

1. Set DNS records that map your domain (or subdomain) to the IP address of your server. For example, `A EXAMPLE-APPLICATION.com 138.197.228.15`.

2. On your server, download the application, configure it, and start it:

   ```console
   # mkdir -p example-application/
   # cd example-application/
   # wget "https://github.com/EXAMPLE-ORGANIZATION/EXAMPLE-APPLICATION/releases/download/v2.0.1/EXAMPLE-APPLICATION--ubuntu--v2.0.1.tar.gz"
   # tar -xzf EXAMPLE-APPLICATION--ubuntu--v2.0.1.tar.gz
   # rm EXAMPLE-APPLICATION--ubuntu--v2.0.1.tar.gz
   # cp EXAMPLE-APPLICATION/_/configuration/example.mjs configuration.mjs
   # nano configuration.mjs
   # cp EXAMPLE-APPLICATION/_/configuration/EXAMPLE-APPLICATION.service /etc/systemd/system/EXAMPLE-APPLICATION.service
   # nano /etc/systemd/system/EXAMPLE-APPLICATION.service
   # systemctl daemon-reload
   # systemctl start EXAMPLE-APPLICATION
   # systemctl enable EXAMPLE-APPLICATION
   ```

### Backup and Migration

All the application data is stored under the `data/` directory. You may perform backups and migrations to new machines by copying that directory, for example:

```console
$ rsync -az --delete --progress root@EXAMPLE-APPLICATION.com:EXAMPLE-APPLICATION/data/ /path/to/backup/
```

### Upgrade

> **Always backup before an upgrade.**

> **Note:** For major updates there are breaking changes that require extra steps which are documented in the changelog.

Download a new version of the application, replace it in the installation directory, and restart it:

```console
# rm -rf /root/EXAMPLE-APPLICATION--deploy/
# mkdir /root/EXAMPLE-APPLICATION--deploy/
# cd /root/EXAMPLE-APPLICATION--deploy/
# wget "https://github.com/EXAMPLE-ORGANIZATION/EXAMPLE-APPLICATION/releases/download/v2.0.1/EXAMPLE-APPLICATION--ubuntu--v2.0.2.tar.gz"
# tar -xzf ./EXAMPLE-APPLICATION--ubuntu--${{ github.ref_name }}.tar.gz
# systemctl stop EXAMPLE-APPLICATION
# mv /root/EXAMPLE-APPLICATION/EXAMPLE-APPLICATION/ /root/EXAMPLE-APPLICATION--deploy/EXAMPLE-APPLICATION--old/ || true
# mv /root/EXAMPLE-APPLICATION--deploy/EXAMPLE-APPLICATION/ /root/EXAMPLE-APPLICATION/EXAMPLE-APPLICATION/
# systemctl start EXAMPLE-APPLICATION
# systemctl enable EXAMPLE-APPLICATION
# rm -rf /root/EXAMPLE-APPLICATION--deploy/
```

## `radically-straightforward--build`

Author HTML, CSS, and browser JavaScript using [tagged templates](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals#tagged_templates) with [`@radically-straightforward/html`](https://github.com/radically-straightforward/radically-straightforward/tree/main/html), [`@radically-straightforward/css`](https://github.com/radically-straightforward/radically-straightforward/tree/main/css), and [`@radically-straightforward/javascript`](https://github.com/radically-straightforward/radically-straightforward/tree/main/javascript), for example:

**`source/index.mts`**

```typescript
import fs from "node:fs/promises";
import childProcess from "node:child_process";
import server from "@radically-straightforward/server";
import html from "@radically-straightforward/html";
import css from "@radically-straightforward/css";
import javascript from "@radically-straightforward/javascript";
import * as caddy from "@radically-straightforward/caddy";

const application = server();

css`
  /* Global CSS, including ‘@font-face’s, typography, ‘.classes’, and so forth. */

  @import "@radically-straightforward/javascript/static/index.css";

  body {
    background-color: blue;
  }
`;

javascript`
  /* Global JavaScript, including library initialization, global functions, and so forth. */

  import * as javascript from "@radically-straightforward/javascript/static/index.mjs";

  console.log(javascript);
`;

application.push({
  method: "GET",
  pathname: "/",
  handler: (request, response) => {
    response.send(html`
      <!doctype html>
      <html>
        <head>
          <link rel="stylesheet" href="/${caddy.staticFiles["index.css"]}" />
          <script src="/${caddy.staticFiles["index.mjs"]}"></script>
        </head>
        <body>
          <h1
            css="${css`
              background-color: green;
            `}"
            javascript="${javascript`
              console.log("Hello World");
            `}"
          >
            @radically-straightforward/build
          </h1>
        </body>
      </html>
    `);
  },
});

const caddyServer = childProcess.spawn(
  "./node_modules/.bin/caddy",
  ["run", "--adapter", "caddyfile", "--config", "-"],
  { stdio: [undefined, "inherit", "inherit"] },
);
caddyServer.stdin.end(caddy.application());
```

Use [`@radically-straightforward/typescript`](https://github.com/radically-straightforward/radically-straightforward/tree/main/typescript) and compile with TypeScript, which generates JavaScript files in the `build/` directory.

> **Note:** You may use other build processes, as long as they generate files at `build/**/*.mjs`.

Call `@radically-straightforward/build`:

> **Note:** `@radically-straightforward/build` overwrites the files at `build/**/*.mjs`.

```console
$ npx build
```

> **Parameters**
>
> - **`--copy-with-hash`:** [Globs](https://nodejs.org/docs/latest/api/fs.html#fspromisesglobpattern-options) of files to be copied into `build/static/`, for example, images, videos, and audios. The file names are appended with a hash of their contents to generate immutable names, for example, `image.jpg` may turn into `image--JF98DJ2LL.jpg`. Consult `build/static.json` for a mapping between the names (or use [`@radically-straightforward/caddy`](https://github.com/radically-straightforward/radically-straightforward/tree/main/caddy)’s `staticFiles`, which reads from `build/static.json`). The `--copy-with-hash` parameter may be provided multiple times for multiple globs. By default the glob `./static/` is already included.
> - **`--copy-without-hash`:** The same as `--copy-with-hash`, but the names of the files are preserved. This is useful for `favicon.ico` and other files which must have particular names. By default the globs `./static/favicon.ico` and `./static/apple-touch-icon.png` are already included.

`@radically-straightforward/build` does the following:

- Overwrites the files at `build/**/*.mjs` (and their corresponding source maps) to extract the tagged templates with CSS and browser JavaScript.

- Uses [esbuild](https://esbuild.github.io/) to create a bundle of CSS and browser JavaScript. The result can be found in the `build/static/` directory. The file names contain hashes of their contents to make them immutable, and you may consult `build/static.json` for a mapping between the names (or use [`@radically-straightforward/caddy`](https://github.com/radically-straightforward/radically-straightforward/tree/main/caddy)’s `staticFiles`, which reads from `build/static.json`). The entrypoint of the CSS is at `index.css` and the entrypoint of the browser JavaScript is at `index.mjs`.

  > **Note:** The bundling process includes transpiling features such as [CSS nesting](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_nesting), including CSS prefixes, minifying, and so forth.

  > **Note:** See [`@radically-straightforward/javascript`](https://github.com/radically-straightforward/radically-straightforward/tree/main/javascript) for library support to use the extracted browser JavaScript.

- Copies the files specified with `--copy-with-hash` and `--copy-without-hash`.

#### Interpolation

In CSS, interpolation is resolved at build time, which means that expressions must be self-contained and not refer to variables in scope.

For example, the following works:

```javascript
css`
  ${["red", "green", "blue"].map(
    (color) => css`
      .text--${color} {
        color: ${color};
      }
    `,
  )}
`;
```

But the following does **not** work, because `colors` can’t be resolved at build time:

```javascript
const colors = ["red", "green", "blue"];
css`
  ${colors.map(
    (color) => css`
      .text--${color} {
        color: ${color};
      }
    `,
  )}
`;
```

---

In some situations you may need to control the CSS at run time, depending on user data. There are two solutions for this, in order of preference:

1. Apply entire snippets of CSS conditionally, for example:

   ```javascript
   html`
     <div
       css="${
         userIsSignedIn
           ? css`
               background-color: green;
             `
           : css`
               background-color: red;
             `
       }"
     ></div>
   `;
   ```

2. When that isn’t viable either, use CSS variables in `style="___"`, for example:

   ```javascript
   html`
     <div
       style="--background-color: ${userIsSignedIn ? "green" : "red"};"
       css="${css`
         background-color: var(--background-color);
       `}"
     ></div>
   `;
   ```

---

In browser JavaScript, interpolation is resolved at run time, and the values are transmitted from the server to the browser as JSON.

For example, the following works:

```javascript
html`
  <div
    javascript="${javascript`
      console.log(${["Hello", 2]});
    `}"
  ></div>
`;
```

But the following does **not** work, because global browser JavaScript does not allow for interpolation:

```javascript
javascript`
  console.log(${["Hello", 2]});
`;
```

### Related Work

#### [vanilla-extract](https://vanilla-extract.style/), [Linaria](https://linaria.dev/), [CSJS](https://www.npmjs.com/package/csjs) with [csjs-extractify](https://www.npmjs.com/package/csjs-extractify), [Radium](https://www.npmjs.com/package/radium), [CSS-Zero](https://www.npmjs.com/package/css-zero), [csstag](https://www.npmjs.com/package/csstag), [ZACS](https://www.npmjs.com/package/@nozbe/zacs) and so forth

These libraries only cover CSS, not browser JavaScript, some of them are tied to other libraries, for example, React, and some of them aren’t maintained anymore.

## `caddy.mjs`

> **Note:** By default the latest version of Caddy is installed. You may specify a version in `package.json` with a `caddy` property, for example:
>
> `package.json`
>
> ```json
> {
>   "caddy": "2.7.5"
> }
> ```

### Usage

```console
$ npx caddy
```

> **Note:** If the command above doesn’t work, which may happen in particular on Windows, use the path to the binary instead of `npx`:
>
> ```console
> > .\node_modules\.bin\caddy
> ```

---

Besides the Caddy binary, `@radically-straightforward/caddy` also comes with helpers to define a [Caddyfile](https://caddyserver.com/docs/quick-starts/caddyfile).

```typescript
import childProcess from "node:child_process";
import caddyfile from "@radically-straightforward/caddy";
import * as caddy from "@radically-straightforward/caddy";

const caddyServer = childProcess.spawn(
  "./node_modules/.bin/caddy",
  ["run", "--adapter", "caddyfile", "--config", "-"],
  { stdio: [undefined, "inherit", "inherit"] },
);
caddyServer.stdin.end(caddy.application());
```

<!-- DOCUMENTATION START: ./source/caddy.mts -->

#### `start()`

```typescript
export function start({
  extraCaddyfile = caddyfile``,
  ...applicationOptions
}: {
  extraCaddyfile?: Caddyfile;
} & Parameters<typeof application>[0] = {}): void;
```

Start a Caddy process with `application()` configuration. If the process crashes, a new one is spawned.

#### `staticFiles`

```typescript
export const staticFiles: {
  [key: string]: string;
};
```

A mapping from static file names to their hashed names, as produced by [`@radically-straightforward/build`](https://github.com/radically-straightforward/radically-straightforward/tree/main/build) and found in `./build/static.json`.

#### `application()`

```typescript
export function application({
  hostname = "localhost",
  systemAdministratorEmail = undefined,
  hstsPreload = false,
  ports = [18000],
  trustedStaticFilesRoots = [
    `* "${path.join(path.join(import.meta.dirname, "..").split(`${path.sep}node_modules${path.sep}`)[0], "build/static/")}"`,
  ],
  untrustedStaticFilesRoots = [],
  extraGlobalOptions = caddyfile``,
}: {
  hostname?: string;
  systemAdministratorEmail?: string;
  hstsPreload?: boolean;
  ports?: number[];
  trustedStaticFilesRoots?: string[];
  untrustedStaticFilesRoots?: string[];
  extraGlobalOptions?: Caddyfile;
} = {}): Caddyfile;
```

A Caddyfile template for an application.

**Parameters**

- **`hostname`:** The [`hostname`](https://nodejs.org/api/url.html#url-strings-and-url-objects) part of the application’s URL, for example, `example.com`.

- **`systemAdministratorEmail`:** The email of the system administrator is used by certificate authorities to contact about certificates. If `undefined`, then the server is run in development mode with the `hostname` `localhost` and a local self-signed certificate.

- **`hstsPreload`:** Whether the `Strict-Transport-Security` header should include the [`preload` directive](https://hstspreload.org/). This is `false` by default, but we recommended that in production you opt into preloading by setting `hstsPreload` to `true` and then submit your domain to the preload list.

- **`ports`:** Ports for the dynamic part of the application to which Caddy reverse proxies—usually several processes of a Node.js server.

- **`trustedStaticFilesRoots`:** [Caddy `root` directives](https://caddyserver.com/docs/caddyfile/directives/root) for static files that are **trusted** by the application, for example, the application’s CSS and browser JavaScript.

- **`untrustedStaticFilesRoots`:** Similar to `trustedStaticFilesRoots`, but for static files that are **untrusted** by the application, for example, user-uploaded avatars, attachments to messages, and so forth.

  > **Note:** Both `trustedStaticFilesRoots` and `untrustedStaticFilesRoots` must refer to **immutable** files. You may use [`@radically-straightforward/build`](https://github.com/radically-straightforward/radically-straightforward/tree/main/build) to build CSS, browser JavaScript, and other static files with immutable and unique file names. Your application should create immutable and unique file names for user-uploaded avatars, attachments to messages, and so forth.

- **`extraGlobalOptions`:** Extra [Caddyfile global options](https://caddyserver.com/docs/caddyfile/options). Useful, for example, to set HTTP ports other than the default.

**Features**

- Turn off [Caddy’s administrative API endpoint](https://caddyserver.com/docs/api). This keeps things simple, at the cost of requiring an application restart to change Caddy’s configurations.

- Set the system administrator email, which is used by certificate authorities to contact about certificates.

- Set the following security headers:

  > **Note:** These headers may be overwritten by the underlying application. This is useful if the application needs to tweak some security settings, for example, Content Security Policy (CSP).
  - **`Strict-Transport-Security`:** Tells the browser that moving forward it should only attempt to load this origin with HTTPS (not HTTP). The `hstsPreload` parameter controls whether to set the [`preload` directive](https://hstspreload.org/)—by default it’s `false`, but it’s recommended that you opt into preloading by setting `hstsPreload: true`.

  - **`Cache-Control`:** Turns off HTTP caching. This is the best setting for the dynamic parts of the application: in the best case the cache may be stale, and in the worst case the cache may include private information that could leak even after signing out. For static files, we recommend that you overwrite this header to enable caching, for example, `header Cache-Control "public, max-age=31536000, immutable"`.

  - **`X-Content-Type-Options`:** Turns off `Content-Type` sniffing, because: 1. The application may break if content sniffing goes wrong; and 2. Content sniffing needs access to the response body but the response body may take long to arrive in streaming responses. Make sure to set the `Content-Type` header appropriately.

  - **`X-XSS-Protection`:** Disables XSS filtering because, ironically, [XSS filtering may make the application vulnerable](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-XSS-Protection#vulnerabilities_caused_by_xss_filtering).

  - **`Permissions-Policy`:** Opts out of [FLoC](https://web.dev/articles/floc).

  - **`Origin-Agent-Cluster`:** Tells the browser to try and isolate the process running the application.

  - **`Content-Security-Policy`:** Allows the application to retrieve content only from the same origin. Inline styles are allowed. Frames and objects are disabled. Forms may only be submitted to the same origin. If you need to serve images/videos/audios from third-party websites (for example, as part of content generated by users), setup a [proxy](https://github.com/radically-straightforward/radically-straightforward/tree/main/server) (it also solves the potential issue of [mixed content](https://developer.mozilla.org/en-US/docs/Web/Security/Mixed_content)).

  - **`Cross-Origin-*-Policy`:** Allow only the same origin to load content from the application. This is the converse of the `Content-Security-Policy` header. For files that you wish to allow embedding in other origins, set `header Cross-Origin-Resource-Policy cross-origin`.

  - **`X-Frame-Options`:** Disallows the application from being embedded in a frame.

  - **`X-Permitted-Cross-Domain-Policies`:** Disallows the application from being embedded in a PDF, a Flash document, and so forth.

  - **`X-DNS-Prefetch-Control`:** Disables DNS prefetching, because DNS prefetching could leak information about the application to potentially untrusted DNS servers.

  - **`Referrer-Policy`:** Tells the browser to not send the `Referer` request header. This makes the application more secure because external links don’t leak information about the URL that the user was on.

- Configure a server for trusted and untrusted static files. Safe untrusted file types are allowed to be embedded in other origins, and unsafe untrusted file types are forced to be downloaded, which prevents user-generated JavaScript from running within the context of the application ([XSS](https://owasp.org/www-community/attacks/xss/)).

- Configure a reverse proxy with load balancing to the dynamic part of the application. The load balancing policy is set to [`cookie`](https://caddyserver.com/docs/caddyfile/directives/reverse_proxy#lb_policy), which uses the `lb` cookie to setup sticky sessions and allows the server to hold state (for example, [`@radically-straightforward/server`’s Live Connections](https://github.com/radically-straightforward/radically-straightforward/tree/main/server#live-connection)).

**References**

- <https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP> and other articles under **HTTP security**.
- <https://owasp.org/www-project-secure-headers/>
- <https://helmetjs.github.io/>

#### `Caddyfile`

```typescript
export type Caddyfile = string;
```

A type alias to make your type annotations more specific.

#### `caddyfile()`

```typescript
export default function caddyfile(
  templateStrings: TemplateStringsArray,
  ...substitutions: Caddyfile[]
): Caddyfile;
```

A [tagged template](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals#tagged_templates) for [Caddyfile](https://caddyserver.com/docs/quick-starts/caddyfile).

#### `dataDirectory()`

```typescript
export function dataDirectory(): string;
```

A best-effort to get the path to the [data directory in which Caddy stores TLS certificates](https://caddyserver.com/docs/conventions#data-directory).

<!-- DOCUMENTATION END: ./source/caddy.mts -->

### Related Work

#### [`caddy-npm`](https://www.npmjs.com/package/caddy-npm)

Only supports specific versions of Caddy and requires an update to the package itself when a new version of Caddy is released. At the time of this writing (2023-11-14) the latest supported version is Caddy 2.1.1 from 2020-06-20 (more than three years old).

`@radically-straightforward/caddy`, on the other hand, supports new versions of Caddy as soon as they’re released.
