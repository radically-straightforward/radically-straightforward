# Radically Straightforward

**🧰 The Radically Straightforward framework for web development**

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

## Radically Straightforward · Cryptography

**🔐 Secure and easy to use cryptographic utilities**

### Installation

```console
$ npm install @radically-straightforward/cryptography
```

### Usage

```typescript
import * as cryptography from "@radically-straightforward/cryptography";
```

<!-- DOCUMENTATION START: ./source/index.mts -->

#### `SymmetricEncryption`

```typescript
export class SymmetricEncryption;
```

##### `SymmetricEncryption.generateKey()`

```typescript
static async generateKey(): Promise<crypto.KeyObject>;
```

##### `SymmetricEncryption.exportKey()`

```typescript
static exportKey(key: crypto.KeyObject): string;
```

##### `SymmetricEncryption.importKey()`

```typescript
static importKey(keyString: string): crypto.KeyObject;
```

##### `SymmetricEncryption.encrypt()`

```typescript
static encrypt(key: crypto.KeyObject, plainText: string): string;
```

##### `SymmetricEncryption.decrypt()`

```typescript
static decrypt(key: crypto.KeyObject, encryptedText: string): string;
```

#### `AsymmetricEncryption`

```typescript
export class AsymmetricEncryption;
```

##### `AsymmetricEncryption.generateKeyPair()`

```typescript
static async generateKeyPair(): Promise<{
    privateKey: string;
    publicKey: string;
  }>;
```

#### `TokenHash`

```typescript
export class TokenHash;
```

##### `TokenHash.hash()`

```typescript
static hash(token: string): string;
```

##### `TokenHash.verify()`

```typescript
static verify(hash: string, token: string): boolean;
```

#### `PasswordHash`

```typescript
export class PasswordHash;
```

##### `PasswordHash.hash()`

```typescript
static async hash(password: string): Promise<string>;
```

##### `PasswordHash.verify()`

```typescript
static async verify(
    hashedPassword: string,
    password: string,
  ): Promise<boolean>;
```

<!-- DOCUMENTATION END: ./source/index.mts -->

## Radically Straightforward · CSS

**💄 CSS in [Tagged Templates](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals#tagged_templates)**

### Installation

```console
$ npm install --save-dev @radically-straightforward/css
```

> **Note:** We recommend installing `@radically-straightforward/css` as a development dependency because `@radically-straightforward/build` can build the `` css`___` `` tagged templates away on the server and bundle the CSS framework on the browser.

> **Note:** We recommend the following tools:
>
> **[Prettier](https://prettier.io):** A code formatter that supports CSS in tagged templates.
>
> **[Prettier - Code formatter](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode):** A [Visual Studio Code](https://code.visualstudio.com/) extension to use Prettier more ergonomically.

### Usage

```typescript
import css, { CSS } from "@radically-straightforward/css";
```

<!-- DOCUMENTATION START: ./source/index.mts -->

#### `CSS`

```typescript
export type CSS = string;
```

A type alias to make your type annotations more specific.

#### `css()`

```typescript
export default function css(
  templateStrings: TemplateStringsArray,
  ...substitutions: (CSS | CSS[])[]
): CSS;
```

A [tagged template](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals#tagged_templates) for CSS:

```typescript
css`
  body {
    background-color: ${"red"};
  }
`;
```

> **Note:** CSS is represented as strings and this tagged template works by performing string interpolation. This is conceptually simple and fast. To extract and process the CSS refer to [`@radically-straightforward/build`](https://www.npmjs.com/package/@radically-straightforward/build).

Interpolated arrays are joined:

```typescript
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

<!-- DOCUMENTATION END: ./source/index.mts -->

#### CSS Framework

Beyond the tagged template to define CSS in JavaScript, `@radically-straightforward/css` also includes a CSS framework featuring a CSS reset, a design system, and helper classes.

To use this framework:

1. Use HTML 5 and include a `<meta name="viewport" />` meta tag:

   ```html
   <!doctype html>
   <html>
     <head>
       <meta
         name="viewport"
         content="width=device-width, initial-scale=1, maximum-scale=1, interactive-widget=resizes-content"
       />
       <!-- ... -->
     </head>
     <body>
       <!-- ... -->
     </body>
   </html>
   ```

   > **Note:** Unfortunately there isn’t a way to set properties about the viewport from CSS, which is why the `<meta name="viewport" />` meta tag is necessary.

   > **Note:** `maximum-scale=1` prevents iOS from zooming into the viewport when a form field is active. People on the internet have written that this could be an accessibility issue because it would prevent users from zooming in with a pinch gesture, but our tests reveal that this is not the case.

2. Include [`@radically-straightforward/css/static/index.css`](./static/index.css) at the top of your CSS:

   ```css
   @import "@radically-straightforward/css/static/index.css";
   /* ... */
   ```

   > **Note:** `@radically-straightforward/javascript` already includes this file. If you’re importing `@radically-straightforward/javascript/static/index.css` you don’t need to import `@radically-straightforward/css/static/index.css` as well.

3. Learn about the framework, particularly the design system, by reading the [the source](./static/index.css).

4. (Optional but recommended) Transpile for broader browser support and bundle your CSS. This framework uses modern CSS features, for example, CSS Nesting and properties that need to be prefixed. We recommend [`@radically-straightforward/build`](https://npm.im/@radically-straightforward/build).

### Related Work

#### [Tailwind](https://tailwindcss.com/)

`@radically-straightforward/css` follows some of the ideas popularized by Tailwind:

- Colocate HTML and its corresponding CSS.

- Include few opinions on style, so that every design looks unique.

- Include a design system with a selection of spaces, colors, fonts, and so forth.

  > **Note**: To learn more about how to use a design system, we recommend [Refactoring UI](https://www.refactoringui.com/) and [Practical Typography](https://practicaltypography.com/).

But `@radically-straightforward/css` is different from Tailwind in how it solves [some issues](https://tailwindcss.com/docs/utility-first#why-not-just-use-inline-styles):

- **Designing with constraints.** The design systems in Tailwind and `@radically-straightforward/css` are largely identical, because we ported Tailwind’s design system. But Tailwind presents its design system as classes, and `@radically-straightforward/css` presents its design system as CSS variables.

  The class names in Tailwind are an extra layer of indirection that you need to learn about: at some point you will have to translate the CSS you find in [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS), blog posts, and so forth, into Tailwind class names. Copying-and-pasting doesn’t work anymore, and using third-party libraries may be awkward.

  In the best of cases the layer of indirection is small, for example, the class `.float-right` corresponds to the CSS `float: right;`. In these cases the class names simply add noise over the CSS that you would write normally.

  In the worst of cases the layer of indirection is more confusing, for example, the class `.m-2` corresponds to the CSS `margin: 0.5rem;`. In Tailwind’s defense, abbreviations like these are used only on the most common properties, and they’re for the most part tasteful. But they’re still one extra layer of indirection, and they can be disorienting, especially to beginners, and especially when they pile up.

  In addition, customizing the design system in Tailwind involves learning about a whole customization system.

  The CSS variables in `@radically-straightforward/css`, on the other hand, integrate seamlessly with the CSS you already know and write, including CSS imported from third-party libraries. Copying-and-pasting snippets from the internet just works and goes well with the rest of the style in the codebase. And customizing is a matter of setting new CSS variables.

- **Responsive design** and **Hover, focus, and other states.** Media queries, pseudo-elements, children, and so forth, are supported in `@radically-straightforward/css` paired with `@radically-straightforward/build`, all while still colocating HTML and its corresponding CSS—you can think of it as inline styles infused with the power of nesting.

> **Note:** Another small quality-of-life gain of `@radically-straightforward/build` over Tailwind: Prettier formats CSS in tagged templates over multiple lines, making the code more readable than the long lines of `class`es in Tailwind.

> **Note:** [Tailwind’s documentation](https://tailwindcss.com/docs/installation) is fantastic and worth the read. It’s a great supplement to [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS), full of examples, and concentrates the most useful CSS properties all in one place. And it includes the CSS version of everything, so you can skip over the Tailwind classes and still benefit from the documentation.

#### [Open Props](https://open-props.style)

It’s a design system similar in spirit to the one included in `@radically-straightforward/css`, in the sense that it’s also presented a CSS variables. Open Props takes the approach of normalizing CSS across browsers, instead of resetting browser styles; it comes with more transitions and animations, and fewer sizes. It also comes with an approach of fixed breakpoints, while in `@radically-straightforward/css`’s style we prefer to use breakpoints case-by-case.

## Radically Straightforward · Documentation

**📚 Extract documentation from TypeScript source files to Markdown**

### Installation

```console
$ npm install --save-dev @radically-straightforward/documentation
```

### Usage

Document your TypeScript code with comments of the form `/** ... */` containing Markdown (not JSDoc) above `export`ed function declarations, variable declarations, class declarations, and TypeScript types alias declarations, for example:

`index.mts`

```typescript
/**
 * Example of `FunctionDeclaration`.
 *
 * **`exampleOfParameter`:** Example of some documentation about a parameter.
 *
 * **Return:** Example of some documentation about the return value.
 */
export default async function exampleOfFunctionDeclaration(
  exampleOfParameter: string,
): Promise<string> {
  // ...
}

/**
 * Example of `VariableDeclaration`.
 */
export const exampleOfVariableDeclaration: string =
  "exampleOfVariableDeclaration";

/**
 * Example of `ClassDeclaration`.
 */
export class ExampleOfClassDeclaration {
  /**
   * Example of `ClassMethod`.
   */
  exampleOfClassMethod(): void {
    // ...
  }

  /**
   * Example of `ClassProperty`.
   */
  exampleOfClassProperty: string = "exampleOfClassProperty";
}

/**
 * Example of `TSTypeAliasDeclaration`.
 */
export type ExampleOfTSTypeAliasDeclaration = string;

// Example of last line for command.
```

> **Note:** Include type annotations in function declarations, variable declarations, and class declarations. There are tools, for example, Visual Studio Code, which can display tooltips including types even when there are no type annotations because they infer the types based on the values in declarations, but this tool doesn’t do that.

In your documentation, include directives, for example:

`README.md`

```markdown
## Example of \`@radically-straightforward/documentation\`

### Extract TypeScript Documentation

<!-- DOCUMENTATION: ./index.mts -->

### Run Command

<!-- DOCUMENTATION: $ tail -n 1 ./index.mts -->
```

> **Note:** Besides pointing at TypeScript files a directive may also contain a command line. This is useful, for example, to include the command-line help explaining command-line parameters: `<!-- DOCUMENTATION: $ ./example-tool --help -->`.

Run this tool to extract the comments from the TypeScript files and include them in the documentation:

```console
$ npx documentation [inputs...]
```

> **Note:** If you don’t provide `inputs`, by default `documentation` runs on `./README.md`.

> **Note:** Don’t modify by hand the parts of the documentation that were generated by this tool or you would risk having your modifications overwritten the next time you run the tool.

You must rerun this tool when the TypeScript files are modified. We suggest including this as part of the build process, for example:

`package.json`

```json
{
  "scripts": {
    "prepare": "... && documentation"
  }
}
```

### Related Work

#### [TSDoc](https://tsdoc.org/)

TSDoc is based on JSDoc tags, for example, `@param`, `@returns`, and so forth. In this tool we avoid JSDoc markup and use only Markdown, because:

1. JSDoc is yet another markup language to learn.
2. Sometimes JSDoc and Markdown interact unpredictably.
3. Most of the benefit of JSDoc is in informing types, which is subsumed by TypeScript.

#### [TypeDoc](https://typedoc.org/)

TypeDoc, in conjunction with [`typedoc-plugin-markdown`](https://www.npmjs.com/package/typedoc-plugin-markdown), does something very similar to this tool, but it relies on JSDoc tags and we found the formatting that it produces to be a bit clunky—we prefer to keep the TypeScript syntax which is well-known. Also, we added a directive to run command lines, which are helpful, for example, when documenting command-line tools.

## Radically Straightforward · Examples

**🥸 Example data for testing**

### Installation

```console
$ npm install @radically-straightforward/examples
```

### Usage

```typescript
import * as examples from "./index.mjs";
```

<!-- DOCUMENTATION START: ./source/index.mts -->

#### `name()`

```typescript
export function name(): string;
```

Examples of names of people.

**Sources**

- **First names:** https://www.ssa.gov/oact/babynames/decades/century.html
- **Last names:** https://www.thoughtco.com/most-common-us-surnames-1422656

#### `text()`

```typescript
export function text({
  model = textModel,
  length = 10,
}: {
  model?: {
    [predecessor: string]: {
      [successor: string]: {
        count: number;
        percentile: number;
      };
    };
  };
  length?: number;
} = {}): string;
```

Example text.

If the `length` is `0`, then the text is short and may not contain punctuation, which is suitable, for example, for the title of a conversation.

The default `model` mostly talks about food. You may train your own `model` on other subjects by following these steps:

1. Create a file called `urls.json` with a list of Wikipedia articles on subjects that the `model` should talk about, for example:

   `urls.json`

   ```json
   [
     "https://en.wikipedia.org/wiki/Maple_syrup",
     "https://en.wikipedia.org/wiki/Chocolate_chip"
   ]
   ```

2. Run the binary that comes with `@radically-straightforward/examples` to collect those Wikipedia articles:

   ```console
   $ npx examples collect
   ```

3. A file called `corpus.json` is created with the collected Wikipedia articles, and the `urls.json` file is updated with more Wikipedia articles.

   Select the articles that you consider relevant in `urls.json`, return to step 1, and repeat until enough enough Wikipedia articles have been collected. A bigger corpus yields a richer model with more diverse example texts, but it also produces bigger files and risks going off-topic.

4. Train the `model` with the binary that comes with `@radically-straightforward/examples`:

   ```console
   $ npx examples train
   ```

   This produces a file called `model.json` which includes the model, and its contents can be provided to `text()` as the `model`.

   At this point you may delete the files `urls.json` and `corpus.json` if you wish.

**References**

- https://healeycodes.com/generating-text-with-markov-chains
- https://www.youtube.com/watch?v=eGFJ8vugIWA

<!-- DOCUMENTATION END: ./source/index.mts -->

#### Avatars

The folder `avatars/` contains 263 examples of faces.

These people don’t exist, the faces were collected from https://github.com/NVlabs/stylegan2 / https://drive.google.com/drive/folders/1mTeo3J3Jo6aYImBshLM6XRl_Ua8fqgVW and resized to 256×256px with `avatars/index.mjs`.

### Related Work

#### [Faker](https://www.npmjs.com/package/@faker-js/faker), [casual](https://www.npmjs.com/package/casual), and so forth

These other libraries don’t include text that can be trained on arbitrary topics and avatars.

## Radically Straightforward · HTML

**📄 HTML in [Tagged Templates](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals#tagged_templates)**

### Installation

```console
$ npm install @radically-straightforward/html
```

> **Note:** We recommend the following tools:
>
> **[Prettier](https://prettier.io):** A code formatter that supports HTML in tagged templates.
>
> **[Prettier - Code formatter](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode):** A [Visual Studio Code](https://code.visualstudio.com/) extension to use Prettier more ergonomically.
>
> **[ES6 String HTML](https://marketplace.visualstudio.com/items?itemName=Tobermory.es6-string-html):** A Visual Studio Code extension to syntax highlight HTML in tagged templates.
>
> **[Indentation Level Movement](https://marketplace.visualstudio.com/items?itemName=kaiwood.indentation-level-movement):** A Visual Studio Code extension to navigate in code based on indentation, which helps with long snippets of HTML in tagged templates.

> **Note:** This tool is primarily designed for rendering HTML on the server with Node.js, but it also works in the browser.

### Usage

```typescript
import html, { HTML } from "@radically-straightforward/html";
import * as htmlUtilities from "@radically-straightforward/html";
```

<!-- DOCUMENTATION START: ./source/index.mts -->

#### `HTML`

```typescript
export type HTML = string;
```

A type alias to make your type annotations more specific.

#### `html()`

```typescript
export default function html(
  templateStrings: TemplateStringsArray,
  ...substitutions: (string | string[])[]
): HTML;
```

A [tagged template](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals#tagged_templates) for HTML:

```typescript
html`<p>Leandro Facchinetti</p>`;
```

Sanitizes interpolations to prevent injection attacks:

```typescript
html`<p>${"Leandro Facchinetti"}</p>`;
// => `<p>Leandro Facchinetti</p>`
html`<p>${`<script>alert(1);</script>`}</p>`;
// => `<p>&lt;script&gt;alert(1);&lt;/script&gt;</p>`
```

> **Note:** Sanitization is only part of the defense against injection attacks. Also deploy the following measures:
>
> - Serve your pages with UTF-8 encoding.
> - Have your server send the header `Content-Type: text/html; charset=utf-8`.
> - If you want to be extra sure that the encoding will be picked up by the browser, include a `<meta charset="utf-8" />` meta tag. (But HTML 5 documents must be encoded in UTF-8, so it should be sufficient to declare your document as HTML 5 by starting it with `<!DOCTYPE html>`.)
> - Always use quotes around HTML attributes (for example, `href="https://leafac.com"` instead of `href=https://leafac.com`).
> - See <https://wonko.com/post/html-escaping/>.

> **Note:** This library works by concatenating strings. It doesn’t prettify the output (if you need that you may, for example, call [Prettier](https://prettier.io/) programmatically on the output of `` html`___` ``), and it doesn’t generate any kind of [virtual DOM](https://reactjs.org/docs/faq-internals.html). The virtues of this approach are that this library is conceptually simple and it is one order of magnitude faster than [`ReactDOMServer.renderToStaticMarkup()`](https://react.dev/reference/react-dom/server/renderToStaticMarkup) (performance matters because rendering may be one of the most time-consuming tasks in responding to a request).

Opt out of sanitization with `$${___}` instead of `${___}`:

```typescript
html`<div>$${`<p>Leandro Facchinetti</p>`}</div>`;
// => `<div><p>Leandro Facchinetti</p></div>`
```

> **Note:** Only opt out of sanitization if you are sure that the interpolated string is safe, in particular it must not contain user input, otherwise you’d be open to injection attacks:
>
> ```typescript
> html`<div>$${`<script>alert(1);</script>`}</div>`;
> // => `<div><script>alert(1);</script></div>`
> ```

> **Note:** You must opt out of sanitization when the interpolated string is itself the result of `` html`___` ``, otherwise the escaping would be doubled:
>
> ```typescript
> html`
>   <div>
>     Good (escape once): $${html`<p>${`<script>alert(1);</script>`}</p>`}
>   </div>
> `;
> // =>
> // `
> //   <div>
> //     Good (escape once): <p>&lt;script&gt;alert(1);&lt;/script&gt;</p>
> //   </div>
> // `
>
> html`
>   <div>
>     Bad (double escaping): ${html`<p>${`<script>alert(1);</script>`}</p>`}
>   </div>
> `;
> // =>
> // `
> //   <div>
> //     Bad (double escaping): &lt;p&gt;&amp;lt;script&amp;gt;alert(1);&amp;lt;/script&amp;gt;&lt;/p&gt;
> //   </div>
> // `
> ```

> **Note:** As an edge case, if you need a literal `$` before an interpolation, interpolate the `$` itself:
>
> ```typescript
> html`<p>${"$"}${"Leandro Facchinetti"}</p>`;
> // => `<p>$Leandro Facchinetti</p>`
> ```

Interpolated arrays are joined:

```typescript
html`<p>${["Leandro", " ", "Facchinetti"]}</p>`;
// => `<p>Leandro Facchinetti</p>`
```

> **Note:** Interpolated arrays are sanitized:
>
> ```typescript
> html`
>   <p>${["Leandro", " ", "<script>alert(1);</script>", " ", "Facchinetti"]}</p>
> `;
> // =>
> // `
> //   <p>Leandro &lt;script&gt;alert(1);&lt;/script&gt; Facchinetti</p>
> // `
> ```
>
> You may opt out of the sanitization of interpolated arrays by using `$${___}` instead of `${___}`:
>
> ```typescript
> html`
>   <ul>
>     $${[html`<li>Leandro</li>`, html`<li>Facchinetti</li>`]}
>   </ul>
> `;
> // =>
> // `
> //   <ul>
> //     <li>Leandro</li><li>Facchinetti</li>
> //   </ul>
> // `
> ```

#### `sanitize()`

```typescript
export function sanitize(
  text: string,
  replacement: string = sanitize.replacement,
): string;
```

Sanitize text for safe insertion in HTML.

`sanitize()` escapes characters that are meaningful in HTML syntax and replaces invalid XML characters with a string of your choosing—by default, an empty string (`""`). You may provide the `replacement` as a parameter or set a new default by overwriting `sanitize.replacement`. For example, to use the [Unicode replacement character](<https://en.wikipedia.org/wiki/Specials_(Unicode_block)#Replacement_character>):

```typescript
sanitize.replacement = "�";
```

> **Note:** The `` html`___` `` tagged template already calls `sanitize()`, so you must **not** call `sanitize()` yourself or the sanitization would happen twice.

> **Note:** The sanitization to which we refer here is at the character level, not cleaning up certain tags while preserving others. For that, we recommend [`rehype-sanitize`](https://www.npmjs.com/package/rehype-sanitize).

> **Note:** Even this sanitization isn’t enough in certain contexts, for example, HTML attributes without quotes (`<a href=${sanitize(___)}>`) could still lead to XSS attacks.

#### `escape()`

```typescript
export function escape(text: string): string;
```

Escape characters that are meaningful in HTML syntax.

What sets this implementation apart from existing ones are the following:

- **Performance.**

  The performance of the `escape()` function matters because it’s used frequently to escape user input when rendering HTML with the `` html`___` `` tagged template.

  The following are some details on how this implementation is made faster:
  - The relatively new string function `replaceAll()` when used with a string parameter is faster than `replace()` with a regular expression.

  - Perhaps surprisingly, calling `replaceAll()` multiple times is faster than using a single regular expression of the kind `/[&<>"']/g`.

  - And even if we were to use a single regular expression, using `switch/case` would have been faster than the lookup tables that most other implementations use.

  - And also if we were to use regular expressions, using the flag `v` incurs on a very small but consistent performance penalty.

  - And also if we were to use regular expressions, `replace()` is marginally but consistently faster than `replaceAll()`.

  - Measurements performed in Node.js 21.2.0.

- **Supports modern browsers only.**

  Most other implementations escape characters such as `` ` ``, which could cause problems in Internet Explorer 8 and older.

  Some other implementations avoid transforming `'` into the entity `&apos;`, because that entity isn’t understood by some versions of Internet Explorer.

**References**

- <https://github.com/lodash/lodash/blob/ddfd9b11a0126db2302cb70ec9973b66baec0975/lodash.js#L384-L390>
- <https://github.com/mathiasbynens/he/blob/36afe179392226cf1b6ccdb16ebbb7a5a844d93a/src/he.js#L35-L50>
- <https://github.com/fb55/entities/blob/02a5ced5708fa4a91b9f17a038da24d1c6200f1f/src/escape.ts>
- <https://mathiasbynens.be/notes/ambiguous-ampersands>
- <https://wonko.com/post/html-escaping/>
- <https://stackoverflow.com/questions/7918868/how-to-escape-xml-entities-in-javascript>

#### `invalidXMLCharacters`

```typescript
export const invalidXMLCharacters: RegExp;
```

A regular expression that matches invalid XML characters.

Use this to remove or replace invalid XML characters, or simply to detect that a string doesn’t contain them. This is particularly useful when generating XML based on user input.

This list is based on **Extensible Markup Language (XML) 1.1 (Second Edition), § 2.2 Characters** (https://www.w3.org/TR/xml11/#charsets). In particular, it includes:

1. `\u{0}`, which is always invalid in XML.
2. The gaps between the allowed ranges in the production rule for `[2] Char` from the “Character Range” grammar.
3. The discouraged characters from the **Note** in that section of the document.

Notably, it does **not** include the “"compatibility characters", as defined in Unicode” mentioned in that section of the document, because that list was difficult to find and doesn’t seem to be very important.

**Example**

```javascript
someUserInput.replace(invalidXMLCharacters, ""); // Remove invalid XML characters.
someUserInput.replace(invalidXMLCharacters, "�"); // Replace invalid XML characters with the Unicode replacement character.
someUserInput.match(invalidXMLCharacters); // Detect whether there are invalid XML characters.
```

**References**

- <https://www.w3.org/TR/xml/#charsets>: An older version of the XML standard.
- <https://en.wikipedia.org/wiki/Valid_characters_in_XML>
- <https://en.wikipedia.org/wiki/XML>
- <https://github.com/felixrieseberg/sanitize-xml-string/blob/661bd881613c0f7555eb7d73b883b853b9826cc6/src/index.ts>: It was the inspiration for this code. The differences are:
  1. We export the regular expression, instead of encapsulating it in auxiliary functions, which arguably makes it more useful.
  2. We are more strict on what we consider to be valid characters (see description above).

<!-- DOCUMENTATION END: ./source/index.mts -->

### Related Work

#### [JSX](https://facebook.github.io/jsx/)

- JSX requires you to deviate from plain HTML in some edge cases, for example, `class="___"` becomes `className="___"`, because the HTML embedded in JavaScript with JSX is turned into function calls and `class` is a reserved word in JavaScript. `@radically-straightforward/html` doesn’t run into this issue, because HTML is treated as strings.

- According to some ad-hoc benchmarks, `@radically-straightforward/html` is one order of magnitude faster than [React’s `renderToStaticMarkup()`](https://react.dev/reference/react-dom/server/renderToStaticMarkup), which is significant because rendering HTML accounts for a good amount of the time spent responding to a request.

- Embedding HTML in the JavaScript is only half of the battle: We also need to embed CSS and browser JavaScript in the embedded HTML itself. In JSX there are two solutions for this: 1. Represent CSS as a JavaScript object (for example, turning `background-color: red;` into `{ backgroundColor: "red" }`); or 2. Use tagged templates (for example, `` css`background-color: red;` ``). Solution 1 is awkward because it introduces one layer of indirection (you can’t, for example, copy-and-paste snippets of CSS you find on the internet). Solution 2 is awkward because is solves the same problem (embedding one language in another) in different ways (HTML turns into JSX, and CSS turns into tagged templates). `@radically-straightforward/html`, along with [`@radically-straightforward/css`](https://github.com/radically-straightforward/radically-straightforward/tree/main/css) and [`@radically-straightforward/javascript`](https://github.com/radically-straightforward/radically-straightforward/tree/main/javascript), presents a unified approach to solve the problem using tagged templates.

- JSX requires an extra compilation step. Admittedly, so does idiomatic use of `@radically-straightforward/css` and `@radically-straightforward/javascript` through [`@radically-straightforward/build`](https://github.com/radically-straightforward/radically-straightforward/tree/main/build).

#### [`html-template-tag`](https://www.npmjs.com/package/html-template-tag)

- Was a major inspiration for this. Its design is simple and great. In particular, I love (and stole) the idea of using `$${___}` for opting out of sanitization.

- [Doesn’t encode arrays by default](https://github.com/AntonioVdlC/html-template-tag/issues/10).

#### [`common-tags`](https://www.npmjs.com/package/common-tags)

- Doesn’t encode interpolated values by default.

- Uses the `safeHtml` tag, which isn’t recognized by Prettier or the Visual Studio Code extension es6-string-html extension.

#### [`escape-html-template-tag`](https://www.npmjs.com/package/escape-html-template-tag)

- Less ergonomic API with `escapeHtml.safe()` and `escapeHtml.join()` instead of the `$${}` trick.

#### [`lit-html`](https://www.npmjs.com/package/lit-html), [`nanohtml`](https://www.npmjs.com/package/nanohtml), [`htm`](https://www.npmjs.com/package/htm), and [`viperhtml`](https://www.npmjs.com/package/viperhtml)

- Have the notion of virtual DOM instead of simple string concatenation.

## Radically Straightforward · JavaScript

**⚙️ Browser JavaScript in [Tagged Templates](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals#tagged_templates)**

### Installation

```console
$ npm install --save-dev @radically-straightforward/javascript
```

> **Note:** We recommend installing `@radically-straightforward/javascript` as a development dependency because `@radically-straightforward/build` removes the `` javascript`___` `` tagged templates from the server code and bundles the browser JavaScript.

> **Note:** We recommend the **[ES6 String HTML](https://marketplace.visualstudio.com/items?itemName=Tobermory.es6-string-html)** Visual Studio Code extension to syntax highlight browser JavaScript in tagged templates.

### Usage

```typescript
import javascript, { JavaScript } from "@radically-straightforward/javascript";
```

<!-- DOCUMENTATION START: ./source/index.mts -->

#### `JavaScript`

```typescript
export type JavaScript = string;
```

A type alias to make your type annotations more specific.

#### `javascript()`

```typescript
export default function javascript(
  templateStrings: TemplateStringsArray,
  ...substitutions: any[]
): JavaScript;
```

A [tagged template](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals#tagged_templates) for browser JavaScript:

```typescript
javascript`
  console.log(${["Hello World", 2]});
`;
```

> **Note:** Browser JavaScript is represented as a string and this tagged template works by performing string interpolation. The substitutions are `JSON.stringify()`ed. This is conceptually simple and fast. To extract and process the browser JavaScript refer to [`@radically-straightforward/build`](https://www.npmjs.com/package/@radically-straightforward/build).

<!-- DOCUMENTATION END: ./source/index.mts -->

### Browser JavaScript

```typescript
css`
  @import "@radically-straightforward/javascript/static/index.css";
`;

javascript`
  import * as javascript from "@radically-straightforward/javascript/static/index.mjs";
`;
```

Importing this module enables the following features:

#### Live Navigation

Detect that the user is following a link, submitting a form, or navigating in browser history and overwrite the browser’s default behavior: instead of loading an entire new page, `morph()` the current page into the new one. This speeds up navigation because CSS and browser JavaScript are preserved. Also, it allows for preserving some browser state (for example, scroll position on a sidebar) through careful use of the same `key="___"` attribute across pages.

Forms in pages using Live Navigation must not use `<form>`. Instead, they must use `<div type="form">` (in block contexts) or `<span type="form">` (in inline contexts).

> **Reasons**
>
> - `<form>` triggers browser validation, which has some issues, including being too permissive with `<input type="email">` (allowing, for example, `localhost`), being too rigid in custom validation, and so forth. We implement our own validation system in `validate()`.
> - `<form>`’s `method="___"` must be either `"GET"` or `"POST"`, but `<div type="form">` supports any HTTP verb.
> - `<div type="form">` sets the `CSRF-Protection` HTTP header to satisfy [`@radically-straightforward/server`’s CSRF Protection mechanism](https://github.com/radically-straightforward/radically-straightforward/tree/main/server#csrf-protection).
> - `<div type="form">`s may be nested.

> **Example**
>
> ```html
> <div type="form" method="PATCH" action="/">
>   <input type="text" name="example" placeholder="Name…" />
>   <button type="submit">Submit</button>
> </div>
> ```

> **Note:** `<button>`s must have an explicit `type="submit"`.

If the pages include the `<meta name="version" content="___" />` meta tag and the versions differ, then Live Navigation is disabled and the user is alerted to reload the page through an element with `key="radically-straightforward--flash"` which you may style.

When loading a new page, a progress bar is displayed on an element with `key="progress-bar"` that is the last child of `<body>`. This element may be styled via CSS.

#### Code Execution through the ``javascript="${javascript`___`}"`` Attribute

When the page is loaded, the browser JavaScript in the ``javascript="${javascript`___`}"`` attribute is executed. This is made to work along with the [`@radically-straightforward/build`](https://github.com/radically-straightforward/radically-straightforward/tree/main/build) package, which extracts browser JavaScript from the server code.

The browser JavaScript in ``javascript="${javascript`___`}"`` attributes may run on the same element on Live Navigation and on Live Connection updates. If you used something like `addEventListener()` the same event listener would be added repeated. Instead, you should use something like the `onclick` property.

#### Custom Form Validation

The default browser form validation is limited in many ways:

- Email verification in `<input type="email" />` is too permissive to be practical, allowing, for example, the email address `example@localhost`, which is technically valid but undesirable.

- Custom validation is awkward to use.

- It isn’t possible to control the style of the error messages.

`@radically-straightforward/javascript` overwrites the default browser behavior and introduces a custom validation mechanism. See `validate()` for more information.

#### Warn about Unsaved Changes before Leaving the Page

If the user has filled a form but hasn’t submitted it and they try to leave the page, then `@radically-straightforward/javascript` warns that they will lose data. See `isModified()` for more information.

#### Add support for the `element.onfocusin` and `element.onfocusout` event handler properties

Unlike most events, browsers don’t support handling the [`focusin`](https://developer.mozilla.org/en-US/docs/Web/API/Element/focusin_event) and [`focusout`](https://developer.mozilla.org/en-US/docs/Web/API/Element/focusout_event) events with `element.onfocusin`/`element.onfocusout` properties—browsers require the use of [`addEventListener()`](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener). We add support for these properties, which are convenient because: 1. They bubble, unlike the related [`focus`](https://developer.mozilla.org/en-US/docs/Web/API/Element/focus_event) and [`blur`](https://developer.mozilla.org/en-US/docs/Web/API/Element/blur_event) events; and 2. Setting event handler properties is idempotent, which is required by `javascript="___"` snippets.

<!-- DOCUMENTATION START: ./static/index.mjs -->

#### `liveConnection()`

```typescript
export async function liveConnection(
  requestId,
  { reloadOnReconnect = false } = {},
);
```

Open a [Live Connection](https://github.com/radically-straightforward/radically-straightforward/tree/main/server#live-connection) to the server.

If a connection can’t be established, then an error message is shown in an element with `key="radically-straightforward--flash"` which you may style.

If the `content` of the meta tag `<meta name="version" content="___" />` has changed, a Live Connection update doesn’t happen. Instead, an error message is shown in an element with `key="radically-straightforward--flash"` which you may style.

This function is only meant to be called if:

1. The request in question is not a Live Connection itself.
2. The request method is `GET`.
3. The response status code is 200.

The `reloadOnReconnect` parameter changes the behavior of Live Connections upon the occasional disconnection. When `reloadOnReconnect` is `false` (the default), the client shows an error message to the user and keeps trying to reconnect, which is useful, for example, in case the server malfunctions. When `reloadOnReconnect` is `true`, then as soon as the connection is reestablished, the browser reloads the page, which is useful during development.

**Example**

```typescript
html`
  <!DOCTYPE html>
  <html
    javascript="${javascript`
      if (${response.mayStartLiveConnection()})
        javascript.liveConnection(
          ${request.id}, {
            reloadOnReconnect: ${
              application.configuration.environment === "development"
            }
          }
        );
    `}"
  >
    <head>
      <meta name="version" content="${application.version}" />
    </head>
  </html>
`;
```

#### `mount()`

```typescript
export function mount(element, content);
```

`morph()` the `element` container to include `content`. `execute()` the browser JavaScript in the `element`. Protect the `element` from changing in Live Connection updates.

#### `execute()`

```typescript
export function execute(element);
```

> **Note:** This is a low-level function—in most cases you want to call `mount()` instead.

Execute the functions defined by the `javascript="___"` attribute, which is set by [`@radically-straightforward/build`](https://github.com/radically-straightforward/radically-straightforward/tree/main/build) when extracting browser JavaScript. You must call this when you insert new elements in the DOM, for example:

```javascript
javascript.execute(
  document
    .querySelector("body")
    .insertAdjacentElement(
      "afterbegin",
      javascript.stringToElement(html`<div javascript="___"></div>`),
    ),
);
```

#### `stringToElements()`

```typescript
export function stringToElements(string, { svg = false } = {});
```

Convert a string into a DOM element. The string may have multiple siblings without a common parent, so `stringToElements()` returns a `<div>` containing the elements. If `svg` is `true`, then the element is created in the SVG namespace, which is necessary for SVG elements to be drawn by the browser, and the container is an `<svg>` tag instead of a `<div>`.

#### `stringToElement()`

```typescript
export function stringToElement(string, options = {});
```

A specialized version of `stringToElements()` for when the `string` is a single element and the wrapper `<div>` is unnecessary.

#### `isModified()`

```typescript
export function isModified(
  element,
  { includeSubforms = false, ignoreIsModifiedProperty = false } = {},
);
```

Detects whether there are form fields in `element` and its `children()` that are modified with respect to their `defaultValue` and `defaultChecked` properties.

You may set `element.isModified = <true/false>` to force the result of `isModified()` for `element` and its `children()`.

You may set the `disabled` attribute on a parent element to disable an entire subtree.

`isModified()` powers the “Your changes will be lost if you continue.” dialog that `@radically-straightforward/javascript` enables by default and the part of `morph()` that updates `<input>`s and `<textarea>`s. You may use `isModified()` in features such as only showing an “Update” button in case there is a form input that has been modified.

#### `reset()`

```typescript
export function reset(element, { includeSubforms = false } = {});
```

Reset form fields from `element` and its `children()` using their `defaultValue` and `defaultChecked` properties, including dispatching the `input` event.

#### `validate()`

```typescript
export function validate(element, { includeSubforms = false } = {});
```

Validate `element` (usually a `<div type="form">`) and its `children()`.

Validation errors are reported with `popover()`s with the `.popover--error` class, which you may style.

You may set the `disabled` attribute on a parent element to disable an entire subtree.

`validate()` supports the `required` and `minlength` attributes, the `type="email"` input type, and custom validation.

For custom validation, use the `onvalidate` event and `throw new ValidationError()`, for example:

```javascript
html`
  <input
    type="text"
    name="name"
    required
    javascript="${javascript`
      this.onvalidate = () => {
        if (this.value !== "Leandro")
          throw new javascript.ValidationError("Invalid name.");
      };
    `}"
  />
`;
```

`validate()` powers the custom validation that `@radically-straightforward/javascript` enables by default.

#### `ValidationError`

```typescript
export class ValidationError extends Error;
```

Custom error class for `validate()`.

#### `serialize()`

```typescript
export function serialize(element, { includeSubforms = false } = {});
```

Produce a [`FormData`](https://developer.mozilla.org/en-US/docs/Web/API/FormData) from the `element` and its `children()`.

You may set the `disabled` attribute on a parent element to disable an entire subtree.

Other than that, `serialize()` follows the behavior of `new FormData(form)`.

#### `stateAdd()`

```typescript
export function stateAdd(element, token);
```

Add a `token` to the `state="___"` attribute

The `state="___"` attribute is meant to be used to hold browser state, for example, whether a sidebar is open.

The `state="___"` attribute is similar to the `class="___"` attribute, and the `state___()` functions are similar to the [`classList` property](https://developer.mozilla.org/en-US/docs/Web/API/Element/classList). The main difference is that `morph()` preserves `state="___"` on Live Connection updates.

The `state="___"` attribute is different from the `style="___"` attribute in that `state="___"` contains `token`s which may be addressed in CSS with the `[state~="___"]` selector and `style="___"` contains CSS directly.

#### `stateRemove()`

```typescript
export function stateRemove(element, token);
```

See `stateAdd()`.

#### `stateToggle()`

```typescript
export function stateToggle(element, token);
```

See `stateAdd()`.

#### `popover()`

```typescript
export function popover({
  element,
  target = element.nextElementSibling,
  trigger = "hover",
  remainOpenWhileFocused = false,
  placement = trigger === "hover"
    ? "top"
    : trigger === "click"
      ? "bottom-start"
      : trigger === "showOnce"
        ? "top"
        : trigger === "none"
          ? "top"
          : (() => {
              throw new Error();
            })(),
  onshow,
  onhide,
});
```

Create a popover (tooltip, dropdown menu, and so forth).

> **Note:** The `target.popoverTriggerElement` property is set to refer to `element`.

**Parameters**

- **`element`:** The element that is used as reference when positioning the popover and that triggers the popover open.

- **`target`:** The element that contains the popover contents. It must have the `type="popover"` type, and it may have one of the `.popover--<color>` classes (see `@radically-straightforward/javascript/static/index.css`). As a special case, if `trigger` is set to `"showOnce"`, then `target` may be a string which is turned into a DOM element by `popover()`.

- **`trigger`:** One of the following:
  - **`"hover"`:** Show the popover on the `element.onmouseenter` or `element.onfocusin` events and hide the popover on the `element.onmouseleave` or `element.onfocusout` events. The `target` must not contain elements that may be focused (for example, `<button>`, `<input>`, and so forth), otherwise keyboard navigation is broken. On `isTouch` devices, `"hover"` popovers don’t show up because they often conflict with `"click"` popovers.

  - **`"click"`:** Show the popover on the `element.onclick` event. When to hide the popover depends on the `remainOpenWhileFocused`. If `remainOpenWhileFocused` is `false` (the default), then the next click anywhere will close the popover—this is useful for dropdown menus with `<button>`s. If `remainOpenWhileFocused` is `true`, then only clicks outside of the popover will close it—this is useful for dropdown menus with `<input>`s. If `remainOpenWhileFocused` is `true` and you need to close the popover programmatically, you may send a `click` event to an element out of the popover, for example, `document.querySelector("body").click()`.

  - **`"showOnce"`:** Show the popover right away, and hide it (and remove it from the DOM) on the next `pointerdown` or `keydown` event.

  - **`"none"`:** Showing and hiding the popover is the responsibility of the caller using the `target.showPopover()` and `target.hidePopover()` functions.

- **`remainOpenWhileFocused`:** See discussion on `trigger: "click"`. This parameter is ignored if `trigger` is something else.

- **`placement`:** One of [Floating UI’s `placement`s](https://floating-ui.com/docs/computePosition#placement).

**Example**

```typescript
html`
  <button
    type="button"
    javascript="${javascript`
      javascript.popover({ element: this });
    `}"
  >
    Example of an element
  </button>
  <div type="popover">Example of a popover.</div>
`;
```

**Implementation notes**

This is inspired by the [Popover API](https://developer.mozilla.org/en-US/docs/Web/API/Popover_API) and [CSS anchor positioning](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_anchor_positioning), but it doesn’t follow the browser implementation exactly. First, because not all browsers support these APIs yet and the polyfills don’t work well enough (for example, they don’t support `position-try`). Second, because the APIs can be a bit awkward to use, for example, asking for you to come up with `anchor-name`s, and using HTML attributes instead of CSS & JavaScript.

We use [Floating UI](https://floating-ui.com/) for positioning and provide an API reminiscent of the discontinued [Tippy.js](https://atomiks.github.io/tippyjs/). The major difference is that in Tippy.js the `content` is kept out of the DOM while the popover is hidden, while we keep the `target` in the DOM (just hidden). This allows, for example, the popover to contain form fields which are submitted on form submission, and it makes inspecting and debugging easier. We also support fewer features and less customization, for example, there isn’t the concept of `interactive` separate of `trigger`, so you can’t create an interactive `"hover"` popover.

#### `parents()`

```typescript
export function parents(element);
```

Returns an array of parents, including `element` itself.

#### `children()`

```typescript
export function children(element, { includeSubforms = true } = {});
```

Returns an array of children, including `element` itself.

#### `nextSiblings()`

```typescript
export function nextSiblings(element);
```

Returns an array of sibling elements, including `element` itself.

#### `previousSiblings()`

```typescript
export function previousSiblings(element);
```

Returns an array of sibling elements, including `element` itself.

#### `setInterval()`

```typescript
export function setInterval(
  element,
  elementProperty,
  utilitiesSetIntervalOptions,
  function_,
);
```

This is an extension of [`@radically-straightforward/utilities`](https://github.com/radically-straightforward/radically-straightforward/tree/main/utilities)’s `setTimeout()` with the following additions:

1. If called multiple times, this version of `setTimeout()` `stop()`s the previous interval so that at most one interval is active at any given time.

2. When the `element`’s [`isConnected`](https://developer.mozilla.org/en-US/docs/Web/API/Node/isConnected) is `false`, the interval is `stop()`ped.

The interval object which offers the `run()` and `stop()` methods is available at `element[name]`.

See, for example, `relativizeDateTimeElement()`, which uses `setInterval()` to periodically update a relative datetime, for example, “2 hours ago”.

#### `isAppleDevice`

```typescript
export const isAppleDevice;
```

Source: <https://github.com/ccampbell/mousetrap/blob/2f9a476ba6158ba69763e4fcf914966cc72ef433/mousetrap.js#L135>

#### `isSafari`

```typescript
export const isSafari;
```

Source: <https://github.com/DamonOehlman/detect-browser/blob/546e6f1348375d8a486f21da07b20717267f6c49/src/index.ts#L166>

#### `isPhysicalKeyboard`

```typescript
export let isPhysicalKeyboard;
```

Whether the user has a physical keyboard or a virtual keyboard on a phone screen. This isn’t 100% reliable, because it works by detecting presses of modifiers keys (for example, `control`), but it works well enough.

#### `shiftKey`

```typescript
export let shiftKey;
```

Whether the shift key is being held. Useful for events such as `paste`, which don’t include the state of modifier keys.

#### `isTouch`

```typescript
export let isTouch;
```

Whether the device has a touch screen, as opposed to a mouse. This is useful, for example, to disable `popover()`s triggered by `"hover"`. See <https://github.com/atomiks/tippyjs/blob/ad85f6feb79cf6c5853c43bf1b2a50c4fa98e7a1/src/bindGlobalEventListeners.ts#L7-L18>.

<!-- DOCUMENTATION END: ./static/index.mjs -->

## Radically Straightforward · Node

**🔨 Utilities for Node.js**

### Installation

```console
$ npm install @radically-straightforward/node
```

### Usage

```typescript
import * as node from "@radically-straightforward/node";
```

#### Graceful Termination

Importing `@radically-straightforward/node` enables graceful termination, which gives your application the opportunity to clean up resources before exiting.

Graceful termination works by listening to the following signals:

- `SIGINT`: Emitted by pressing `⌃C` on the terminal.
- `SIGQUIT`: Emitted by pressing `⌃\` on the terminal.
- `SIGBREAK`: Emitted by pressing `Ctrl+Break` on the terminal **on Windows**.
- `SIGHUP`: Emitted when the terminal is closed while the application is still running.
- `SIGTERM`: Emitted by process managers that wish to terminate the application, for example, `systemd`, `kill`, and so forth.
- `SIGUSR2`: Emitted by [nodemon](https://www.npmjs.com/package/nodemon) to indicate that the application should restart.

> **Note:** Some signals, for example, `SIGKILL`, which may be sent by `kill -9`, cannot be handled and cause the process to terminate immediately without the opportunity to clean up resources.

When one of these signals is received, the `process.once("gracefulTermination")` event is emitted, and your application should handle it to [close HTTP servers](https://nodejs.org/api/http.html#serverclosecallback), [clear timers](https://nodejs.org/api/timers.html#clearimmediateimmediate), and so forth. The goal is to leave the Node.js event loop empty so that the process may terminate naturally.

> **Note:** The `"gracefulTermination"` event is emitted only once.

As one last step before termination, you may handle [Node.js’s `process.once("beforeExit")` event](https://nodejs.org/api/process.html#event-beforeexit), which is emitted after the Node.js event loop is empty, but before the application terminates. This is useful, for example, to close a database connection, to log that the application terminated gracefully, and so forth.

> **Note:** You may wish to close a database connection on `"beforeExit"` instead of `"gracefulTermination"` because during `"gracefulTermination"` an HTTP server may still need the database connection while it’s responding to the last undergoing requests before closing.

> **Note:** According to Node.js’s documentation you may use `"beforeExit"` to add more work to the event loop and prevent the process from terminating, but we advise against using it that way.

> **Note:** Use the `"beforeExit"` event instead of the [`"exit"` event](https://nodejs.org/api/process.html#event-exit) for the following reasons:
>
> 1. The `"exit"` event handler runs in a constrained environment that only allows for synchronous operations, but your cleanup may need to be asynchronous.
> 2. The `"exit"` event is emitted even when the process is terminating in abnormal conditions, for example, because of an uncaught exception, and under these abnormal conditions graceful termination isn’t appropriate.

After the `"gracefulTermination"` event is emitted, if the application doesn’t terminate in 10 seconds, then it’s terminated forcefully with `process.exit(1)`.

<!-- DOCUMENTATION START: ./source/index.mts -->

#### `exit()`

```typescript
export function exit(): void;
```

`exit()` emits the `"gracefulTermination"` event. Upon this event, the application must finish operations that are in progress (for example, finish answering to HTTP requests) and empty the event loop by closing HTTP servers, clearing timeouts, and so forth. If the application is still running 10 seconds after `exit()` is called, then it’s terminated forcefully with `process.exit(1)`.

#### `setInterval()`

```typescript
export function setInterval(
  utilitiesSetIntervalOptions: Parameters<typeof utilities.setInterval>[0],
  function_: Parameters<typeof utilities.setInterval>[1],
): ReturnType<typeof utilities.setInterval>;
```

This is an extension of [`@radically-straightforward/utilities`](https://github.com/radically-straightforward/radically-straightforward/tree/main/utilities)’s `setInterval()` which adds support for graceful termination.

**Example**

```javascript
import timers from "node:timers/promises";
import * as node from "@radically-straightforward/node";

node.setInterval(
  { duration: Temporal.Duration.from({ seconds: 3 }).total("milliseconds") },
  async () => {
    console.log("setInterval(): Running ‘function_’...");
    await timers.setTimeout(
      Temporal.Duration.from({ seconds: 3 }).total("milliseconds"),
    );
    console.log("setInterval(): ...finished running ‘function_’.");
  },
);
```

#### `childProcessKeepAlive()`

```typescript
export function childProcessKeepAlive(
  newChildProcess: () =>
    | ReturnType<(typeof childProcess)["spawn"]>
    | Promise<ReturnType<(typeof childProcess)["spawn"]>>,
): void;
```

Keep a child process alive. If the child process crashes, respawn it. When the process gracefully terminates, gracefully terminate the child process as well.

**Example**

```typescript
node.childProcessKeepAlive(() =>
  childProcess.spawn("node", ["--eval", `http.createServer().listen(18000)`], {
    stdio: "inherit",
  }),
);
```

<!-- DOCUMENTATION END: ./source/index.mts -->

## Radically Straightforward · Package

**📦 Package a Node.js application**

### Installation

```console
$ npm install --save-dev @radically-straightforward/package
```

### Usage

First, prepare your application for packaging. This may include running `npm ci`, `npm run prepare`, and so forth. You may also want to remove directories and files that shouldn’t be distributed, for example, `.git`, `.env`, and so forth.

> **Note:** You don’t need to remove development dependencies from the `node_modules/` directory because `@radically-straightforward/package` does that for you by running `env NODE_ENV=production npm dedupe` in the process of packaging.

Ensure that your application works when you run it using the following command:

```console
$ node ./build/index.mjs
```

> **Note:** If you need to run some other command to start your application, then create a startup script at `./build/index.mjs`.

Then, use `@radically-straightforward/package` to produce a package for distribution, for example:

```console
$ npx package
```

> **Note:** Running this command has some side-effects, for example, removing development dependencies and copying the Node.js executable into `node_modules/.bin/`. This tool has been designed to [run in a build server, for example, GitHub Actions](https://github.com/leafac/kill-the-newsletter/blob/33fda2645c79d81856ef9c9d47ae246df33e5f8f/.github/workflows/main.yml#L19). If you run it locally, then you may want to copy the project directory to a different location and run `npx package` on the copy.

The package will be available as a sibling of the application directory, for example:

- `example-application/`
- `example-application.zip`(Windows) or `example-application.tar.gz` (macOS or Linux)

When extracted, the package includes an executable entrypoint and the application source code, for example:

- `example-application/example-application.cmd`(Windows) or `example-application/example-application` (macOS or Linux)
- `example-application/_/`

And the following is an example of calling the application in macOS or Linux:

```console
$ ./example-application/example-application examples of some extra command-line arguments
```

### How It Works

First `@radically-straightforward/package` cleans up development dependencies and duplicate dependencies with `env NODE_ENV=production npm dedupe`.

Then `@radically-straightforward/package` copies the Node.js binary with which it was executed into the `node_modules/.bin/` directory, where npm installs binaries of dependencies.

Finally `@radically-straightforward/package` creates a `.zip` (Windows) or a `.tar.gz` (macOS or Linux) file including your application’s source code and a shim executable. The shim executable starts your application and forwards command-line arguments, environment variables, standard input/output, signals, and return code.

> **Note:** The `$PACKAGE` environment variable is set to the directory containing your application.

### Related Work

#### [`caxa`](https://www.npmjs.com/package/caxa)

`@radically-straightforward/package` is the evolution of `caxa`.

The most notable difference between `caxa` and `@radically-straightforward/package` is that `caxa` produces a binary which is a single file, while `@radically-straightforward/package` produces a `.zip` (Windows) or a `.tar.gz` (macOS or Linux) containing a directory with the source code of the application and a shim executable. The principle behind the two is similar, because the binary produced by `caxa` is a self-extracting executable and what amounts to a shim executable, but there are some reasons to prefer the approach followed by `@radically-straightforward/package`:

- `@radically-straightforward/package` is more straightforward and less magical. The self-extracting executable created by `caxa` relies on a stub executable written in another language (Go, or shell script, and so forth), and a tarball that is appended to the end of the this stub executable file (notably, appending data to the end of an executable doesn’t corrupt it, which is a strange property that holds in executable formats across Windows, macOS, and Linux). This magic is amusing, but brittle, and has unfortunate side-effects, for example, triggering anti-virus software and complicating signing and notarization.

- `caxa` has to extract the application from the binary. This is extra work that needs to happen on the first call to your application, which slows things down. And it’s non-trivial work too, which needs to take in account race conditions between multiple calls to the application, previously failed attempts of extraction, and so forth.

- `caxa` extracts the application into a temporary directory. This is advantageous because the temporary directory is usually cleaned on reboot, so previous versions of your application aren’t left behind cluttering the filesystem. But as it turns out some operating systems clean the temporary directory even during normal operation, and your application could be corrupted in the middle of operation.

- In macOS and Linux if you simply download an executable from the internet it doesn’t come with the permissions necessary to execute it—you must `chmod a+x example-application` first. Most applications solve this issue by distributing a tarball, which preserves the permissions of executables upon extraction, but this defeats the point of the self-extracting executable produced by `caxa` in the first place.

`@radically-straightforward/package` also improves upon `caxa` in a few other aspects:

- `@radically-straightforward/package` is simpler to use. It provides sensible defaults instead of asking for several command-line arguments. It doesn’t include obscure features of `caxa`, for example, the ability to generate a macOS Application Bundle (`.app`), and the ability to package from JavaScript as opposed to the command-line.

- In macOS and Linux, `@radically-straightforward/package` calls the underlying application with `exec`, replacing the current process instead of creating a child process. This simplifies the process tree and solves issues related to forwarding signals. Unfortunately Windows doesn’t support `exec`, so a child process is still used in that case.

#### [`pkg`](https://www.npmjs.com/package/pkg)

The core issue with packaging Node.js applications into binaries are modules written in C/C++. The Node.js binary insists on loading those modules from the filesystem, so your application ends up having to be present as multiple files in the filesystem.

`pkg` solves this issue by patching the Node.js binary. This solution produces an elegant output: a single binary for your application. Also, you may precompile your application into a V8 snapshot, which is faster to startup and allows for obfuscating the source code. But patching the Node.js binary has some disadvantages: it’s prone to errors (for example, issues related to ECMAScript modules), it needs to be updated when new versions of Node.js come out, it’s slow to build if you have to compile Node.js from scratch, and for some time `pkg` lagged behind Node.js releases.

## Radically Straightforward · Server

**🦾 HTTP server in Node.js**

### Introduction

`@radically-straightforward/server` is a layer on top of Node.js’s [HTTP server](https://nodejs.org/api/http.html). The `server()` function is similar to [`http.createServer()`](https://nodejs.org/api/http.html#httpcreateserveroptions-requestlistener), and we follow Node.js’s way of doing things as much as possible. You should familiarize yourself with how to create a server with Node.js to appreciate what `@radically-straightforward/server` provides—the rest of this documentation assumes that you have read [Node.js’s documentation](https://nodejs.org/api/http.html).

Here’s an overview of `@radically-straightforward/server` provides on top of Node.js’s `http` module:

- **[Router](#router):** Simple to understand and powerful.

- **[Request Parsing](#request-parsing):** Including file uploads.

- **[Response Helpers](#response-helpers):** Set cookies with secure options by default, send redirect responses, and so forth.

- **[Live Connection](#live-connection):** Update a page with new contents without reloading (for better user experience) using server-side rendering (for better developer experience), detect that the user has internet connection, and much more.

- **[Health Check](#health-check):** A simple but useful feature that’s built-in.

- **[Image/Video/Audio Proxy](#imagevideoaudio-proxy):** Avoid issues with [mixed content](https://developer.mozilla.org/en-US/docs/Web/Security/Mixed_content) and [Content Security Policy](https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP).

- **[CSRF Protection](#csrf-protection):** It’s built-in.

- **[Convenient Defaults](#convenient-defaults):** Logging of requests and responses, graceful termination, and so forth.

### Installation

```console
$ npm install @radically-straightforward/server
```

### Example

```typescript
import server from "@radically-straightforward/server";
import * as serverTypes from "@radically-straightforward/server";
import html from "@radically-straightforward/html";

// CSRF Protection is turned off to simplify this example. You should use `@radically-straightforward/javascript` with Live Navigation instead.
const application = server({ csrfProtectionExceptionPathname: new RegExp("") });

const messages = new Array<string>();

application.push({
  method: "GET",
  pathname: "/",
  handler: (request, response) => {
    response.send(html`
      <!doctype html>
      <html>
        <head></head>
        <body>
          <h1>@radically-straightforward/server</h1>
          <ul>
            $${messages.map((message) => html`<li>${message}</li>`)}
          </ul>
          <form method="POST">
            <input type="text" name="message" placeholder="Message…" required />
            <button type="submit">Send</button>
          </form>
        </body>
      </html>
    `);
  },
});

application.push({
  method: "POST",
  pathname: "/",
  handler: (
    request: serverTypes.Request<{}, {}, {}, { message: string }, {}>,
    response,
  ) => {
    if (
      typeof request.body.message !== "string" ||
      request.body.message.trim() === ""
    )
      throw "validation";
    messages.push(request.body.message);
    response.redirect();
  },
});
```

Visit <http://localhost:18000>.

### Features

#### Router

Node.js’s `http.createServer()` expects one `requestListener`—a function which is capable of handling every kind of request that your server may ever receive. But typically it makes more sense to organize an application into multiple functions, which may even live in different files. For example, one function for the home page, another for the settings page, and so forth. And these functions should run only if the HTTP request satisfies some conditions, for example, the function for the settings page should run only if the HTTP method is `GET` and the pathname is `/settings`.

That’s what the `@radically-straightforward/server` router does: It allows you to define multiple functions that are called depending on the characteristics of the request.

See the [`Route` type](#route) for more details.

> **Compared to Other Libraries**
>
> `@radically-straightforward/server`’s router is simpler: It’s an Array of [`Route`s](#route) that are tested against the request one by one in order and that may or may not apply. A `@radically-straightforward/server` application is more straightforward to understand than, for example, an application that uses [Express’s nested `Router`s and things like `next("route")`](https://expressjs.com/en/4x/api.html).
>
> At the same time, `@radically-straightforward/server`’s router has features that other libraries lack, for example:
>
> - When a route has finished running, `@radically-straightforward/server` checks whether a response has been sent and stops subsequent routes from running. This prevents you from writing content to a response that has already `end()`ed.
> - When every route has been considered, `@radically-straightforward/server` checks whether the response hasn’t been sent and responds with an error. This prevents you from leaving a request without a response.
>
> Together, this means that `@radically-straightforward/server` does the right thing without you having to remember to call `next()`.
>
> > **Note:** If you need to run code after the response has been sent (that is, code that would be below a call to `next()` in an Express middleware), you should use Node.js’s `response.once("close")` event.
>
> Also, `@radically-straightforward/server`’s routes support asynchronous functions, which is unsupported in Express version 4 (it’s supported in the 5 beta version).

#### Request Parsing

The Node.js `http` module only parses the request up to the point of distinguishing the headers from the body and separating the headers from one another. This is by design, to keep things flexible.

In `@radically-straightforward/server` we take request parsing some steps further, satisfying the needs of most web applications. We parse the request URL, cookies, body (including regular forms and file uploads), and so forth.

We also include an assortment of request helpers including a unique request identifier, a logger, and so forth.

See the [`Request` type](#request) for more details.

> **Compared to Other Libraries**
>
> `@radically-straightforward/server` is more batteries-included in this area, and it doesn’t require any configuration (consider, for example, [Express’s `app.use(express.urlencoded({ extended: true }))`](https://expressjs.com/en/4x/api.html#express.urlencoded)).

#### Response Helpers

Send cookies and redirects with secure options by default.

See the [`Response` type](#response) for more details.

> **Compared to Other Libraries**
>
> `@radically-straightforward/server` offers fewer settings and less **sugar**, for example, instead of [Express’s `response.json(___)`](https://expressjs.com/en/4x/api.html#res.json), you should use `response.setHeader("Content-Type", "application/json; charset=utf-8").send(JSON.stringify(___))`.

#### Live Connection

Live Connections are a simple but powerful solution to many typical problems in web applications, for example:

- Update a page with new contents without reloading (for better user experience) using server-side rendering (for better developer experience).

- Detect that the user has internet connection (or, more specifically, that the browser may connect to the server).

- Register that a user is online.

- Detect that a new version of the application has been deployed and a reload may be necessary.

- In development, perform a reload when a file has been modified (something often called **Live Reload** in other tools).

- And more…

> **Note:** Use Live Connections with [`@radically-straightforward/javascript`](https://github.com/radically-straightforward/radically-straightforward/tree/main/javascript#liveconnection), which implements the browser side of these features and subsumes many of the details below.

A Live Connection is a variation on a `GET` request in which the server keeps the connection open and the browser waiting for more content. When there’s a change that requires an update on the page, the server runs the `request` and `response` through the routes again and sends the updated page to the browser through that connection.

From the perspective of the application developer this is advantageous because there’s a single source of truth for how to present a page to the user: the server-side rendered page. It’s as if the browser knew that a new version of a page is available and requested it. Also, in combination with [`@radically-straightforward/javascript`](https://github.com/radically-straightforward/radically-straightforward/tree/main/javascript#liveconnection) only the part of the page that changed is touched (without the need for virtual DOMs, complex browser state management, and so forth).

To establish a Live Connection perform a `GET` request with the `Live-Connection` header set to the `request.id` of the request for the original page (or, failing that, to a random string which will become the `request.id` moving forward), for example:

```javascript
await fetch(location.href, {
  headers: { "Live-Connection": requestIdWhichWasObtainedInSomeWay },
});
```

This changes the behavior of `@radically-straightforward/server`:

- The `Content-Type` of the response is set to `application/json-lines; charset=utf-8` ([JSON lines](https://jsonlines.org/)).

- You may not set headers or cookies (which includes not being able to manipulate user sessions).

- `response.send(___)` doesn’t end the response, but `response.write(___)`s it in a new line of JSON, so that the browser stays connected and waiting for more content.

- Periodically a heartbeat (a newline without any JSON) is sent to keep the connection alive even when there are pieces of infrastructure that would otherwise close inactive connections, for example, a proxy on the user’s network.

- Periodically an update is sent with a new version of the page (encoded as a line of JSON). On the server this is implemented by running the `request` and `response` through the routes again. On the browser there should be code to read the streaming response and render the new version of the page by applying the changes without reloading.

- You may trigger an immediate update by performing a request coming from the same machine in which the server is running with a method of `POST` at pathname `/__live-connections` including a form field called `pathname` which is a regular expression for `pathname`s that should receive an immediate update.

- A [`request.liveConnection`](#requestliveconnection) property is set.

> **Note:** If you’re running the server in multiple processes, then Live Connections requires the load balancer to have sticky sessions, because the management of Live Connections is stateful. That’s the default in [`@radically-straightforward/caddy`](https://github.com/radically-straightforward/radically-straightforward/tree/main/caddy).

**Example**

```typescript
import server from "@radically-straightforward/server";
import * as serverTypes from "@radically-straightforward/server";

const application = server();

application.push({
  method: "GET",
  pathname: new RegExp("^/conversations/(?<conversationId>[0-9]+)$"),
  handler: (request, response) => {
    response.send(
      `<!DOCTYPE html>
        <html>
          <head>
            <script>
              (async () => {
                const responseBodyReader = (await fetch(location.href, { headers: { "Live-Connection": ${JSON.stringify(request.id)} } })).body.pipeThrough(new TextDecoderStream()).getReader();
                while (true) {
                  const value = (
                    await responseBodyReader.read().catch(() => ({ value: undefined }))
                  ).value;
                  if (value === undefined) break;
                  console.log(value);
                }
              })();
            </script>
          </head>
          <body>Live Connection: ${Temporal.Now.instant().toString()}. Open the Developer Tools Console and see the updates arriving.</body>
        </html>
      `,
    );
  },
});
```

Visit <http://localhost:18000/conversations/10>.

Send an immediate update with one of the following snippets:

```typescript
await fetch("http://localhost:18000/__live-connections", {
  method: "POST",
  headers: { "CSRF-Protection": "true" },
  body: new URLSearchParams({ pathname: "^/conversations/10$" }),
});
```

```console
$ curl --request POST --header "CSRF-Protection: true" --data "pathname=^/conversations/10$" "http://localhost:18000/__live-connections"
```

> **Compared to Other Libraries**
>
> Some tools like [Hotwire](https://hotwired.dev/) has similar concepts, but Live Connection as implemented in `@radically-straightforward/server` is a novel idea.
>
> A Live Connection is reminiscent of [Server-Sent Events (SSE)](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events). Unfortunately SSEs are limited in features, for example, they don’t allow for sending custom headers (we need a `Live-Connection` header to communicate back to the server the `request.id` of the request for the original page, which avoids an immediate update upon establishing every connection). What’s more, SSEs don’t appear to receive much attention from browser implementors and are unlikely to receive new features.

#### Health Check

An endpoint at `/_health` to test whether the application is online. It may be used by [`@radically-straightforward/monitor`](https://github.com/radically-straightforward/radically-straightforward/tree/main/monitor), by [Caddy’s active health checks](https://caddyserver.com/docs/caddyfile/directives/reverse_proxy#active-health-checks), and so forth.

> **Compared to Other Libraries**
>
> Typically you either have to add a third-party library specifically to handle health checks, or you have to implement them yourself. In fairness, a health check is straightforward to implement, but it’s nice to have the server library take care of that for you, and it’s nice to have a predictable endpoint for the health check.

#### Image/Video/Audio Proxy

An endpoint at `/_proxy?destination=<URL>` (for example, `/_proxy?destination=https%3A%2F%2Finteractive-examples.mdn.mozilla.net%2Fmedia%2Fcc0-images%2Fgrapefruit-slice-332-332.jpg`) which proxies images, videos, and audios from other origins.

This is useful for content generated by users that includes images/videos/audios from third-party websites. It avoids issues with [mixed content](https://developer.mozilla.org/en-US/docs/Web/Security/Mixed_content) and [Content Security Policy](https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP).

> **Compared to Other Libraries**
>
> Typically you either have to add a third-party library specifically to handle image/video/audio proxying, or you have to implement it yourself.
>
> Note that the implementation in `@radically-straightforward/server` is very simple: it doesn’t resize images, reencode videos, and so forth; it doesn’t cache images/videos/audios to potentially speed things up and to prevent content from disappearing as third-party websites change; and so forth.

#### CSRF Protection

`@radically-straightforward/server` implements the simplest yet effective protection against CSRF: [Requiring a custom request header for non-`GET` requests](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html#employing-custom-request-headers-for-ajaxapi).

In your application:

- Don’t let routes with method `GET` have side-effects.

- Ensure that all requests with methods other than `GET` (for example, `POST`, `PATCH`, `PUT`, `DELETE`, and so forth) include a header of `CSRF-Protection: true`. If you’re using regular HTML forms, we recommend using [`@radically-straightforward/javascript`’s Live Navigation](https://github.com/radically-straightforward/radically-straightforward/tree/main/javascript#live-navigation) which already does this.

- If there are routes that really should not have CSRF protection, use [`server()`’s `csrfProtectionExceptionPathname` option](#server).

#### Convenient Defaults

- **Logging**: In the style of [`@radically-straightforward/utilities`’s `log()`](https://github.com/radically-straightforward/radically-straightforward/tree/main/utilities#log).

- **Graceful Termination:** Using [`@radically-straightforward/node`’s graceful termination](https://github.com/radically-straightforward/radically-straightforward/tree/main/node#graceful-termination).

- **Automatic Management of Uploaded Files:** When parsing the request, the uploaded files are put in a temporary directory, and if the application doesn’t move them to a permanent location, they’re automatically deleted after the response is sent.

- **Designed to Be Used with a Reverse Proxy ([Caddy](https://github.com/radically-straightforward/radically-straightforward/tree/main/caddy)):** A reverse proxy is essential in deploying a Node.js application. It provides HTTPS, HTTP/2 (and newer versions), load balancing between multiple server processes, static file serving, and so forth. Node.js could provide these features, but it’d be slower and clunkier at them. `@radically-straightforward/server` is designed to be used with [`@radically-straightforward/caddy`](https://github.com/radically-straightforward/radically-straightforward/tree/main/caddy), which entails the following:
  - The server binds to `localhost` (because Caddy runs on the same machine) and doesn’t respond to requests coming from other machines.

  - The server trusts the `X-Forwarded-For`, `X-Forwarded-Proto`, and `X-Forwarded-Host` request headers, which normally could be spoofed but can be trusted because they’re set by Caddy.

  - The server doesn’t support serving static files—it doesn’t have the equivalent of [`express.static()`](https://expressjs.com/en/4x/api.html#express.static).

- **Request Size Limits and Timeouts:**

  | Issue           | HTTP response status                                                | Handled by                                                                                                                      |
  | --------------- | ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
  | Headers too big | [431](https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/431) | [Node.js](https://nodejs.org/api/http.html#httpcreateserveroptions-requestlistener) (`maxHeaderSize`)                           |
  | Body too big    | [413](https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/413) | [busboy](https://www.npmjs.com/package/busboy) (`headerPairs`, `fields`, `fieldNameSize`, `fieldSize`, `files`, and `fileSize`) |
  | Headers timeout | [408](https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/408) | [Node.js](https://nodejs.org/api/http.html#httpcreateserveroptions-requestlistener) (`headersTimeout`)                          |
  | Body timeout    | [408](https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/408) | [Node.js](https://nodejs.org/api/http.html#httpcreateserveroptions-requestlistener) (`requestTimeout`)                          |

### Usage

```typescript
import server from "@radically-straightforward/server";
import * as serverTypes from "@radically-straightforward/server";
```

<!-- DOCUMENTATION START: ./source/index.mts -->

#### `Server`

```typescript
export type Server = ReturnType<typeof server>;
```

A `Server` is an auxiliary type for convenience.

#### `Route`

```typescript
export type Route = {
  ip?: string | RegExp;
  method?: string | RegExp;
  pathname?: string | RegExp;
  error?: boolean;
  handler: (
    request: Request<{}, {}, {}, {}, {}>,
    response: Response,
  ) => void | Promise<void>;
};
```

A `Route` is a combination of some conditions that the request must satisfy for the `handler` to be called, and the `handler` that produces a response. An application is an Array of `Route`s.

- **`ip`:** The IP address of the request, for example `"127.0.0.1"` or `/^127\.\d+.\d+.\d+$/`.

- **`method`:** The HTTP request method, for example `"GET"` or `/^PATCH|PUT$/`.

- **`pathname`:** The [`pathname`](https://nodejs.org/api/url.html#url-strings-and-url-objects) part of the HTTP request. [Named capturing groups](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions/Groups_and_backreferences) are available in the `handler` under `request.pathname`, for example, given `pathname: new RegExp("^/conversations/(?<conversationPublicId>[0-9]+)$")`, the `conversationPublicId` is available at `request.pathname.conversationPublicId`.

- **`error`:** Indicates that this `handler` should only be called if a previous `handler` threw an exception.

- **`handler`:** The function that produces the response. It’s similar to a function that you’d provide to [`http.createServer()`](https://nodejs.org/api/http.html#httpcreateserveroptions-requestlistener) as a `requestListener`, with two differences: 1. The `handler` is called only if the request satisfies the conditions above; and 2. The `request` and `response` parameters are extended with extra functionality (see `Request` and `Response`). The `handler` may be synchronous or asynchronous.

#### `Request`

```typescript
export type Request<Pathname, Search, Cookies, Body, State> =
  http.IncomingMessage & {
    id: string;
    start: bigint;
    log: (...messageParts: string[]) => void;
    ip: string;
    URL: URL;
    pathname: Partial<Pathname>;
    search: Partial<Search>;
    cookies: Partial<Cookies>;
    body: Partial<Body>;
    state: Partial<State>;
    error?: unknown;
    getFlash?: () => string | undefined;
    liveConnection: boolean;
  };
```

An extension of [Node.js’s `http.IncomingMessage`](https://nodejs.org/api/http.html#class-httpincomingmessage) with the following extra functionality:

- **`id`:** A unique request identifier.

- **`start`:** A timestamp of when the request arrived.

- **`log()`:** A logging function which includes information about the request and formats the message with [`@radically-straightforward/utilities`’s `log()`](https://github.com/radically-straightforward/radically-straightforward/tree/main/utilities#log).

- **`ip`:** The IP address of the request originator as reported by [Caddy](https://github.com/radically-straightforward/radically-straightforward/tree/main/caddy) (the reverse proxy) (uses the `X-Forwarded-For` HTTP request header).

- **`URL`:** The [`request.url`](https://nodejs.org/api/http.html#messageurl) parsed into a [`URL` object](https://developer.mozilla.org/en-US/docs/Web/API/URL), including the appropriate protocol (uses the `X-Forwarded-Proto` HTTP request header) and host (uses the `X-Forwarded-Host` or the `Host` HTTP request header) as reported by Caddy.

- **`pathname`:** The variable parts of the [`pathname` part of the `URL`](https://nodejs.org/api/url.html#url-strings-and-url-objects), as defined in the named capturing groups of the regular expression from the `route`’s `pathname`. Note that this depends on user input, so it’s important to validate explicitly (the generic `Pathname` in TypeScript is `Partial<>` to encourage you to perform these validations).

- **`search`:** The [`search` part of the `URL`](https://nodejs.org/api/url.html#url-strings-and-url-objects) parsed into an object. If a field name ends in `[]`, for example, `colors[]`, then multiple occurrences of the same field are captured into an array—this is useful for `<input type="checkbox" />`s with the same `name`. Note that this depends on user input, so it’s important to validate explicitly (the generic `Search` in TypeScript is `Partial<>` to encourage you to perform these validations).

- **`cookies`:** The cookies sent via the `Cookie` header parsed into an object. Note that this depends on user input, so it’s important to validate explicitly (the generic `Cookies` in TypeScript is `Partial<>` to encourage you to perform these validations).

- **`body`:** The request body parsed into an object. Uses [busboy](https://www.npmjs.com/package/busboy). It supports `Content-Type`s `application/x-www-form-urlencoded` (the default type of form submission in browsers) and `multipart/form-data` (used for uploading files). Form fields become strings, and files become `RequestBodyFile` objects. The files are saved to disk in a temporary directory and deleted after the response is sent—if you wish to keep the files you must move them to a permanent location. If a field name ends in `[]`, for example, `colors[]`, then multiple occurrences of the same field are captured into an array—this is useful for `<input type="checkbox" />`s with the same `name`, and for uploading multiple files. Note that this depends on user input, so it’s important to validate explicitly (the generic `Body` in TypeScript is `Partial<>` to encourage you to perform these validations).

- **`state`:** An object to communicate state across multiple `handler`s that handle the same request, for example, a handler may authenticate a user and set a `request.state.user` property for subsequent `handler`s to use. Note that the generic `State` in TypeScript is `Partial<>` because the state may not be set depending on which `handler`s ran previously—you may either use runtime checks that the expected `state` is set, or use, for example, `request.state.user!` if you’re sure that the state is set by other means.

- **`error:`** In error handlers, this is the error that was thrown by a previous handler.

  > **Note:** There’s an special kind of error that may be thrown, which is the string `"validation"`. This sets the HTTP response status to [422](https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/422) instead of [500](https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/500).

- **`getFlash()`:** Get a flash message that was set by a previous `response` that `setFlash()` and then `redirect()`ed. This is useful, for example, for a message such as “User settings updated successfully.” (This function is only available in requests that are **not** Live Connections, because Live Connections must not set headers.)

- **`liveConnection`:** Whether the Request is a Live Connection.

#### `RequestBodyFile`

```typescript
export type RequestBodyFile = busboy.FileInfo & {
  file: true;
  path: string;
};
```

A type that may appear under elements of `request.body` which includes information about the file that was uploaded and the `path` in a temporary directory where you may find the file. The files are deleted after the response is sent—if you wish to keep them you must move them to a permanent location.

#### `Response`

```typescript
export type Response = http.ServerResponse & {
  mayStartLiveConnection: () => boolean;
  setCookie?: (key: string, value: string, maxAge?: number) => Response;
  deleteCookie?: (key: string) => Response;
  setFlash?: (message: string) => Response;
  send: (responseBody?: string) => Response;
  redirect?: (
    destination?: string,
    type?: "see-other" | "temporary" | "permanent" | "live-navigation",
  ) => Response;
  ended: boolean;
};
```

An extension of [Node.js’s `http.ServerResponse`](https://nodejs.org/api/http.html#class-httpserverresponse) with the following extra functionality:

- **`mayStartLiveConnection()`:** Whether the Response may start a Live Connection.

- **`setCookie`():** Sets a [`Set-Cookie` header](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Set-Cookie) with secure settings. Also updates the `request.cookies` object so that the new cookies are visible from within the request itself. (This function is only available in requests that are **not** Live Connections, because Live Connections must not set headers.)

  > **Note:** The noteworthy cookie settings are the following:
  >
  > - The cookie name is prefixed with [`__Host-`](https://developer.mozilla.org/en-US/docs/Web/HTTP/Cookies#__host-). This assumes that the application is available under a single domain, and that the application is the only thing running on that domain (it can’t, for example, be mounted under a `/my-application/` pathname and share a domain with other applications).
  > - The `SameSite` cookie option is set to `None`, which is necessary for things like SAML to work (for example, when the Identity Provider sends a `POST` request back to the application’s Assertion Consumer Service (ACS), the application needs the cookies to determine if there’s a previously established session).

- **`deleteCookie()`:** Sets an expired [`Set-Cookie` header](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Set-Cookie) without a value and with the same secure settings used by `setCookie`. Also updates the `request.cookies` object so that the new cookies are visible from within the request itself. (This function is only available in requests that are **not** Live Connections, because Live Connections must not set headers.)

- **`setFlash()`:** Set a flash message that will be available to the next `request` via `getFlash()` (the next `request` typically is the result of a `redirect()`ion). This is useful, for example, for a message such as “User settings updated successfully.” (This function is only available in requests that are **not** Live Connections, because Live Connections must not set headers.)

- **`send()`:** Similar to `response.end()`, but sets the `ended` flag (see below) and supports Live Connections.

- **`redirect()`:** Sends the [`Location` header](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Location) and an HTTP status of [303 (`"see-other"`)](https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/303) (default), [307 (`"temporary"`)](https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/307), or [308 (`"permanent"`)](https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/308). Note that there are no options for the legacy statuses of [301](https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/301) and [302](https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/302), because they may lead some clients to change the HTTP method of the redirected request by mistake. The `destination` parameter is relative to `request.URL`, for example, if no `destination` is provided, then the default is to redirect to the same `request.URL`. (This function is only available in requests that are **not** Live Connections, because Live Connections must not set headers.) There’s a special `type` of redirect, `"live-navigation"`, which can be used with Live Navigation to force a browser to load the `Location` normally (that is, without the Live Navigation mechanism), which clears the Live Navigation cache. This is useful, for example, upon signing in and signing out, because the user can’t use the browser navigation to, after a sign in, go back to the sign in form, or, more importantly, after a sign out, go back to a page that’s only visible while signed in.

- **`ended`:** Whether the response has been produced and no further Routes need to be considered. This flag is set by `send()` and `redirect()`, and it may be set manually if, for example, you respond with `stream.pipeline(___, response)`.

#### `server()`

```typescript
export default function server({
  port = 18000,
  csrfProtectionExceptionPathname = "",
}: {
  port?: number;
  csrfProtectionExceptionPathname?: string | RegExp;
} = {}): Route[];
```

An extension of [Node.js’s `http.createServer()`](https://nodejs.org/api/http.html#httpcreateserveroptions-requestlistener) which provides the extra functionality of `@radically-straightforward/server`. Refer to the `README` for more information.

- **`port`:** A port number for the server. By default it’s `18000`, which is well out of the range of most applications to avoid collisions.

- **`csrfProtectionExceptionPathname`:** Exceptions for the CSRF prevention mechanism. This may be, for example, `new RegExp("^/saml/(?:assertion-consumer-service|single-logout-service)$")` for applications that work as SAML Service Providers which include routes for Assertion Consumer Service (ACS) and Single Logout (SLO), because the Identity Provider makes the browser send these requests as cross-origin `POST`s (but SAML includes other mechanisms to prevent CSRF in these situations).

<!-- DOCUMENTATION END: ./source/index.mts -->

### Related Work

#### Server Libraries

- <https://expressjs.com/>
- <https://fastify.dev/>
- <https://koajs.com/>
- <https://hono.dev/>
- <https://routup.net/>
- <https://itty.dev/itty-router>
- <https://github.com/lukeed/worktop>
- And so forth…

For a feature-by-feature comparison, refer to the sections named **Compared to Other Libraries**.

In a nutshell, `@radically-straightforward/server` does **less and more** than other libraries. It does **less** in the sense of not including a templating language (use [`@radically-straightforward/html`](https://github.com/radically-straightforward/radically-straightforward/tree/main/html) instead), having a more simpler router, and so forth. It does **more** in the sense of parsing requests including file uploads, Live Connections, CSRF protection, and so forth.

Also, `@radically-straightforward/server` follows a more didactic approach. It avoids Embedded Domain-Specific Languages (eDSL) (for example, Express’s `.get("/")`), in favor of a more explicit and flexible approach.

#### Live Connection

- <https://hotwired.dev/>
- <https://github.com/phoenixframework/phoenix_live_view>

Live Connections were inspired by the projects above, but it’s conceptually simpler—it boils down to keeping a connection alive and re-running `request` and `response` through the application when an update is necessary.

We expect that Live Connections are interoperable in the sense that other libraries and frameworks, even those implemented in other programming languages, may implement a similar idea.

#### Server-Sent Events

- <https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events>

The way Live Connections work is very similar (and inspired) by the stock browser functionality called Server-Sent Events. What sets them apart are:

- We have more control over the HTTP request for a Live Connection. This is useful, for example, to include the `Live-Connection` HTTP header which identifies the original request and allows the server to avoid a redundant update as soon as the connection is established.

- In Live Connection updates we use [JSON lines](https://jsonlines.org/) instead of the more obscure `text/event-stream` format.

- We may see more HTTP features being available in Live Connections, whereas Server-Sent Events probably won’t see many improvements moving forward because it seems to be a low priority for browser developers. See <https://github.com/whatwg/html/issues/2177>.

- We have observed some edge cases in which the Server-Sent Events connection was closed and not retried, while Live Connections retries are more reliable.

#### Image/Video/Audio Proxy

- <https://github.com/atmos/camo>
- <https://github.com/imgproxy/imgproxy>
- <https://github.com/willnorris/imageproxy>
- <https://github.com/http-party/node-http-proxy>
- <https://github.com/chimurai/http-proxy-middleware>
- <https://github.com/cookpad/ecamo>
- <https://github.com/weserv/images>
- <https://github.com/jpmckinney/image-proxy>
- <https://github.com/sdepold/node-imageable>
- <https://github.com/marcjacobs1021/node-image-proxy>

The projects above, particularly camo, were the inspiration for this feature. The differences are:

- It’s a feature of the server library, instead of being a separate service to manage.

- It’s simpler: It doesn’t implement a image resizer, video re-encoder, cache, and so forth.

- It doesn’t support HMAC to guarantee that the requests came from the same origin and prevent abuse. Instead, it relies on a [Cross-Origin Resource Policy](https://github.com/radically-straightforward/radically-straightforward/tree/main/caddy#application) which prevents proxied content from being embedded in third-party websites.

## Radically Straightforward · SQLite

**🗃️ SQLite with tagged templates, migrations, and other utilities**

### Installation

```console
$ npm install @radically-straightforward/sqlite
```

> **Note:** We recommend the **[ES6 String HTML](https://marketplace.visualstudio.com/items?itemName=Tobermory.es6-string-html)** Visual Studio Code extension to syntax highlight SQL in tagged templates.

> **Note:** We recommend **[DBeaver](https://dbeaver.io/)** to interact with the database, including visualizing the current schema (including an automatically generated entity–relationship diagram), testing queries, and so forth.

### Usage

```typescript
import sql, { Database } from "@radically-straightforward/sqlite";
```

<!-- DOCUMENTATION START: ./source/index.mts -->

#### `Database`

```typescript
export class Database extends sqlite.DatabaseSync;
```

An extension of `node:sqlite`’s `DatabaseSync` which adds the following features:

1. A way to run queries using tagged templates.

   > **Note:** This is different from `SQLTagStore` in the following ways:
   >
   > 1. It allows nesting query fragments, for example:
   >
   >    ```typescript
   >    sql`
   >      select "id", "name"
   >      from "users"
   >      where
   >        "name" = ${"Leandro Facchinetti"}
   >        ${shouldFilterByAge ? sql`and "age" = ${35}` : sql``};
   >    `;
   >    ```
   >
   > 2. The tags in the tagged templates don’t execute the queries, for example:
   >
   >    ```typescript
   >    // SQLTagStore
   >    sql.get`select "name" from "users";`;
   >
   >    // Database
   >    database.get(sql`select "name" from "users";`);
   >    ```
   >
   >    This is better because it works with syntax highlighting with the **[ES6 String HTML](https://marketplace.visualstudio.com/items?itemName=Tobermory.es6-string-html)** extension for Visual Studio Code.
   >
   > 3. It isn’t a LRU cache. This shouldn’t be a problem because there’s a bounded number of queries in the source code.

2. An auxiliary function for running transactions.

3. A migration system.

4. Better defaults for running SQLite on the server, avoiding the `SQLITE_BUSY` error.

5. Automatic resource management (close the database upon graceful termination).

6. A background job mechanism.

7. A scheduled background job mechanism.

8. A caching mechanism.

##### `Database.loadExtension()`

```typescript
loadExtension(extension: string): this;
```

Load an SQLite extension and disable loading extensions afterward. This is a security measure to avoid loading malicious extensions through SQL injection, for example, `select load_extension('malicious.so');`).

##### `Database.migrate()`

```typescript
async migrate(
    ...migrations: (Query | ((database: this) => void | Promise<void>))[]
  ): Promise<this>;
```

A migration system based on [the steps for general schema changes in SQLite](https://www.sqlite.org/lang_altertable.html#making_other_kinds_of_table_schema_changes). The migration system implements steps 1–2, 11–12, and you must implement steps 3–10 in the migrations that you define.

A migration may be:

1. A query, for example:

   ```typescript
   sql`
     create table "users" (
       "id" integer primary key autoincrement,
       "name" text not null
     ) strict;
   `;
   ```

2. A function, which may be asynchronous:

   ```typescript
   async (database) => {
     database.run(
       sql`
         insert into "users" ("name") values (${"Leandro Facchinetti"});
       `,
     );
   };
   ```

**Guidelines**

1. As your application evolves, append migrations to the call to `migrate()` but don’t edit or remove existing migrations. Think of the call to `migrate()` as an immutable record of the history of your database schema.

2. Run `migrate()` as your application starts, so that the database schema is always up-to-date.

3. Don’t call `migrate()` multiple times in your application.

4. The migration system guarantees that each migration will run successfully at most once. A migration is run in a database transaction, and if it fails (for example, if it throws an exception), then the transaction is rolled back.

   > **Note:** A migration that fails in the middle may still have had side-effects up to the point of failure (for example, having had written a file to the filesystem), and that could cause issues. Make migrations as free of side-effects as possible.

5. The migration system doesn’t include a way to roll back a migration that has already run successfully. Instead, when necessary, you must create a new migration that undoes the work of the problematic migration.

   > **Why?** This makes managing migrations more straightforward, and in any non-trivial case rollback is impossible anyway (for example, if a migration involves dropping a table, then rolling it back would involve bringing back data that has been deleted).

6. You may consult the status of your database schema with the [`pragma user_version`](https://www.sqlite.org/pragma.html#pragma_user_version), which holds the number of migrations that have been run successfully.

7. The migration system sets several `pragma`s that make SQLite better suited for running on the server, avoiding the `SQLITE_BUSY` error. See <https://kerkour.com/sqlite-for-servers>.

##### `Database.execute()`

```typescript
execute(query: Query): void;
```

Execute DDL statements, for example, `create table`, `drop index`, and so forth. Multiple statements may be included in the same query. The query must not include interpolation.

##### `Database.run()`

```typescript
run(query: Query): sqlite.StatementResultingChanges;
```

Run a DML statement, for example, `insert`, `update`, `delete`, and so forth.

##### `Database.get()`

```typescript
get<Type>(query: Query): Type | undefined;
```

Run a `select` statement that returns a single result.

> **Note:** If the `select` statement returns multiple results, only the first result is returned, so it’s better to write statements that return a single result (for example, using `limit`).

> **Note:** The `Type` parameter is [an assertion](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#type-assertions). If you’d like to ensure that the values returned from the database are of a certain type, you must implement a runtime check instead.

##### `Database.all()`

```typescript
all<Type>(query: Query): Type[];
```

Run a `select` statement that returns multiple results as an Array.

> **Note:** We recommend including an explicit `order by` clause to specify the order of the results.

> **Note:** If the results are big and you don’t want to load them all at once, then use `iterate()` instead.

##### `Database.iterate()`

```typescript
iterate<Type>(query: Query): NodeJS.Iterator<Type>;
```

Run a `select` statement that returns multiple results as an iterator.

> **Note:** If the results are small and you may load them all at once, then use `all()` instead.

##### `Database.transaction()`

```typescript
transaction<Type>(function_: () => Type): Type;
```

Execute a function in a transaction. The transaction is `immediate` to avoid `SQLITE_BUSY` errors. See <https://kerkour.com/sqlite-for-servers>.

##### `Database.transactionAsync()`

```typescript
async transactionAsync<Type>(function_: () => Promise<Type>): Promise<Type>;
```

Execute an asynchronous function in a transaction. The transaction is `exclusive` to avoid issues with multiple asynchronous functions interleaving their transactions. This function is reserved for special cases, for example, migrations.

##### `Database.backgroundJob()`

```typescript
backgroundJob({
    type,
    startAt = Temporal.Now.instant().toString(),
    parameters = null,
  }: {
    type: string;
    startAt?: string;
    parameters?: any;
  }): void;
```

A background job system with the following features:

- Persist background jobs in the database so that they are preserved to run later even if the process crashes.

- Allow jobs to be worked on by multiple Node.js processes.

- Impose a timeout on jobs.

- Retry jobs that failed.

- Schedule jobs to run in the future.

- Log the progress of a job throughout the system.

> **Note:** You may use the same database for application data and background jobs, which is simpler to manage, or separate databases for application data for background jobs, which may be faster because background jobs write to the database often and SQLite locks the database on writes.

This method adds a background job to the queue, and `backgroundJobWorker()` defines the worker.

> **Note:** A job that times out may actually end up running to completion, despite being marked for retrying in the future. This is a consequence of using [`@radically-straightforward/utilities`](https://github.com/radically-straightforward/radically-straightforward/tree/main/utilities)’s `timeout()`.

> **Note:** A job may be found in the database with a starting date that is too old. This may happen because a process crashed while working on the job without the opportunity to clean things up. This job is logged as `EXTERNAL TIMEOUT` and scheduled for retry.

**References**

- https://github.com/collectiveidea/delayed_job
- https://github.com/betterment/delayed
- https://github.com/bensheldon/good_job
- https://github.com/litements/litequeue
- https://github.com/diamondio/better-queue-sqlite

##### `Database.backgroundJobWorker()`

```typescript
backgroundJobWorker<Type>(
    {
      type,
      timeout = Temporal.Duration.from({
        minutes: 5,
      }).total("milliseconds"),
      retryIn = Temporal.Duration.from({
        minutes: 5,
      }).total("milliseconds"),
      retries = 10,
      ...nodeSetTimeoutOptions
    }: {
      type: string;
      timeout?: number;
      retryIn?: number;
      retries?: number;
    } & Partial<Parameters<typeof node.setInterval>[0]>,
    function_: (parameters: Type) => void | Promise<void>,
  ): ReturnType<typeof node.setInterval>;
```

This defined a background job worker. See `backgroundJob()`.

##### `Database.scheduledBackgroundJobWorker()`

```typescript
scheduledBackgroundJobWorker(
    {
      schedule,
      ...sqliteBackgroundJobWorkerOptions
    }: {
      schedule: string;
    } & Parameters<typeof this.backgroundJobWorker>[0],
    function_: ({
      lastScheduledAt,
      scheduledAt,
    }: {
      lastScheduledAt: string;
      scheduledAt: string;
    }) => void | Promise<void>,
  ): void;
```

Schedule background jobs with a certain periodicity, similar to `cron`. The `schedule` uses the syntax of [`cron-parser`](https://npm.im/cron-parser).

##### `Database.cache()`

```typescript
cache(key: string, valueGenerator: () => string): string;
```

A simple cache mechanism backed by the SQLite database.

If the `key` is not found, then the `valueGenerator()` is called and its result is stored. If the `key` is found, then the stored `value` is returned and `valueGenerator()` is not called.

The cache holds at most `this.cacheSize` items (by default `10_000`). As new items are added, the least recently used (LRU) items are deleted.

The `key` must contain all the information that identifies the `value`, for example, `` `messages/${message.id}/updatedAt/${message.updatedAt}` ``. As the `message` is updated, old cache entries aren’t expired explicitly, but fall out of the cache as new items are added.

This cache is appropriate for storing server-side HTML that’s expensive to compute, memoized values in dynamic programming, and so forth.

The advantages of using SQLite instead of something like a `Map` in the JavaScript process itself are that the cache persists across application restarts, and that the cache may be shared across multiple processes of the same application.

The advantage of using SQLite instead of something like Redis or Memcached is that it’s less infrastructure to maintain.

You may want to have the cache in the same database as the application, because it’s simpler. Or you may prefer to have the cache in a dedicated database, because the cache involves a lot of writes, which could slow down other parts of the application.

**References**

- <https://guides.rubyonrails.org/caching_with_rails.html#low-level-caching>
- <https://signalvnoise.com/posts/3113-how-key-based-cache-expiration-works>

**Implementation Notes**

We don’t use a transaction between consulting the cache and updating the cache so that things are as fast as possible: a transaction would lock writes to the database for longer—not to mention that `valueGenerator()` may be asynchronous in `cacheAsync()`, and it runs between these two steps. As a consequence, in case of a race condition, the `key` may appear multiple times in the cache. But that isn’t an issue, because the `key` isn’t `unique` in the schema, so no uniqueness constraint violation happens, and if the cache is being used correctly and `valueGenerator()` returns the same value every time, then both `key`s will have the same `value`, and one of them will not be used and naturally fall out of the cache at some point.

##### `Database.cacheAsync()`

```typescript
async cacheAsync(
    key: string,
    valueGenerator: () => string | Promise<string>,
  ): Promise<string>;
```

An asynchronous version of `cache()` for when the `valueGenerator()` is asynchronous.

#### `Query`

```typescript
export type Query = {
  source: string;
  parameters: (null | number | bigint | string | Buffer)[];
};
```

A database query. This is what’s generated by the `` sql`___` `` tagged template.

#### `sql()`

```typescript
export default function sql(
  templateStrings: TemplateStringsArray,
  ...substitutions: (null | number | bigint | string | Buffer | Query)[]
): Query;
```

A tagged template that generates a database query.

You may interpolate values and query fragments, for example:

```typescript
sql`
  select "id", "name"
  from "users"
  where
    "name" = ${"Leandro Facchinetti"}
    ${shouldFilterByAge ? sql`and "age" = ${35}` : sql``};
`;
```

> **Note:** The interpolated values are turned into binding parameters to protect from SQL injection.

<!-- DOCUMENTATION END: ./source/index.mts -->

## Radically Straightforward · TypeScript

**✅ TypeScript configuration**

### Installation

```console
$ npm install --save-dev @radically-straightforward/typescript
```

### Usage

`tsconfig.json`

```json
{
  "extends": "@radically-straightforward/typescript",
  "include": ["source/**/*"],
  "compilerOptions": {
    "rootDir": "./source/",
    "outDir": "./build/"
  }
}
```

> **Note:** The installation of `@radically-straightforward/typescript` should create `tsconfig.json` in the appropriate location.

### Related Work

#### [`@sindresorhus/tsconfig`](https://www.npmjs.com/package/@sindresorhus/tsconfig)

Similar in spirit, but we make fewer decisions in terms of syntax (`noImplicitReturns`, `noImplicitOverride`, and so forth), we enable `isolatedModules` for [esbuild’s benefit](https://esbuild.github.io/content-types/#isolated-modules), and so forth.

## Radically Straightforward · Utilities

**🔧 Utilities for Node.js and the browser**

### Installation

```console
$ npm install @radically-straightforward/utilities
```

### Usage

```typescript
import * as utilities from "@radically-straightforward/utilities";
```

<!-- DOCUMENTATION START: ./source/index.mts -->

#### `sleep()`

```typescript
export function sleep(duration: number): Promise<void>;
```

A promisified version of `setTimeout()`. Bare-bones: It doesn’t even offer a way to `clearTimeout()`. Useful in JavaScript that may run in the browser—if you’re only targeting Node.js then you’re better served by [`timersPromises.setTimeout()`](https://nodejs.org/api/timers.html#timerspromisessettimeoutdelay-value-options).

#### `PromiseWithResolvers()`

```typescript
export function PromiseWithResolvers<Type>(): {
  promise: Promise<Type>;
  resolve: (value: Type | PromiseLike<Type>) => void;
  reject: (reason?: any) => void;
};
```

A polyfill for [`Promise.withResolvers()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/withResolvers) to be used until browser support gets better.

#### `randomString()`

```typescript
export function randomString(): string;
```

A fast random string generator. The generated strings vary in length, but are generally around 10 characters. The generated strings include the characters `[a-z0-9]`. The generated strings are **not** cryptographically secure—if you need that, then use [`crypto-random-string`](https://www.npmjs.com/package/crypto-random-string).

#### `log()`

```typescript
export function log(...messageParts: string[]): void;
```

Tab-separated logging.

#### `JSONLinesTransformStream`

```typescript
export class JSONLinesTransformStream extends TransformStream;
```

A [TransformStream](https://developer.mozilla.org/en-US/docs/Web/API/TransformStream) to convert a stream of a string with JSON lines into a stream of JSON objects.

**Example**

```typescript
const reader = new Blob([
  `\n\n${JSON.stringify("hi")}\n${JSON.stringify({ hello: "world" })}\n`,
])
  .stream()
  .pipeThrough(new TextDecoderStream())
  .pipeThrough(new utilities.JSONLinesTransformStream())
  .getReader();
(await reader.read()).value; // => "hi"
(await reader.read()).value; // => { hello: "world" }
(await reader.read()).value; // => undefined
```

#### `capitalize()`

```typescript
export function capitalize(string: string): string;
```

Capitalizes the first letter of a string. It’s different from [Lodash’s `capitalize()`](https://lodash.com/docs/4.17.15#capitalize) in that it doesn’t lowercase the rest of the string.

#### `dedent()`

```typescript
export function dedent(
  templateStrings: TemplateStringsArray,
  ...substitutions: any[]
);
```

Removes indentation from a [tagged template](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals#tagged_templates) for more readable code.

This is different from [the dedent package](https://www.npmjs.com/package/dedent) in the order of execution: the dedent package resolves interpolations first and removes indentation second, while `dedent()` removes indentation first and resolves interpolations second.

This different comes in play when the interpolated string contains newlines and indentation: with the dedent package the interpolated string must be aware of the context in which it’s used or it may break the dedenting, but with `dedent()` the dedenting works regardless of the string being interpolated.

Consider the following example:

```javascript
const exampleOfInterpolatedString =
  "example of\n an interpolated string including a newline and indentation";

dedentPackage`
  Here is an

  ${exampleOfInterpolatedString}

  followed by some more text.
`;
// => "Here is an\n\n example of\nan interpolated string including a newline and indentation\n\n followed by some more text."

utilities.dedent`
  Here is an

  ${exampleOfInterpolatedString}

  followed by some more text.
`;
// => "Here is an\n\nexample of\n an interpolated string including a newline and indentation\n\nfollowed by some more text."
```

#### `formatDateTime()`

```typescript
export function formatDateTime(zonedDateTime: Temporal.ZonedDateTime): string;
```

Formats a `Temporal.ZonedDateTime` in the format `2026-10-22 15:25`.

#### `formatDate()`

```typescript
export function formatDate(zonedDateTime: Temporal.ZonedDateTime): string;
```

Formats a `Temporal.ZonedDateTime` in the format `2026-10-22`.

#### `formatTime()`

```typescript
export function formatTime(zonedDateTime: Temporal.ZonedDateTime): string;
```

Formats a `Temporal.ZonedDateTime` in the format `15:25`.

#### `zonedDateTimeToRelativeTimeFormat()`

```typescript
export function zonedDateTimeToRelativeTimeFormat(
  zonedDateTime: Temporal.ZonedDateTime,
  {
    preposition = false,
  }: {
    preposition?: boolean;
  } = {},
): string;
```

Returns a relative datetime, for example, `just now` (less than 5 minutes), `5 minutes ago` (rounded to the nearest 5 minutes), `in 5 minutes` (rounded to the nearest 5 minutes), `2 hours ago`, `in 2 hours`, `yesterday`, `tomorrow`, `2 days ago`, `in 2 days`, `on 2026-10-22`, and so forth.

- **`preposition`:** Whether to return `2026-10-22` or `on 2026-10-22`.

#### `tokenize()`

```typescript
export function tokenize(
  text: string,
  {
    stopWords = new Set(),
    stopWordsAction = "delete",
    stem = (token) => token,
  }: {
    stopWords?: Set<string>;
    stopWordsAction?: "delete" | "mark";
    stem?: (token: string) => string;
  } = {},
): {
  token: string;
  tokenIsStopWord: boolean;
  start: number;
  end: number;
}[];
```

Process text into tokens that can be used for full-text search.

The part that breaks the text into tokens matches the behavior of [SQLite’s Unicode61 Tokenizer](https://www.sqlite.org/fts5.html#unicode61_tokenizer).

The `stopWords` are removed from the text. They are expected to be the result of `normalizeToken()`.

The `stem()` allows you to implement, for example, [SQLite’s Porter Tokenizer](https://www.sqlite.org/fts5.html#porter_tokenizer).

Reasons to use `tokenize()` instead of SQLite’s Tokenizers:

1. `tokenize()` provides a source map, linking each to token back to the ranges in `text` where they came from. This is useful in `highlight()`. [SQLite’s own `highlight()` function](https://www.sqlite.org/fts5.html#the_highlight_function) doesn’t allow you to, for example, do full-text search on just the text from a message, while `highlight()`ing the message including markup.
2. The `stopWords` may be removed.
3. The `stem()` may support other languages, while SQLite’s Porter Tokenizer only supports English.

When using `tokenize()`, it’s appropriate to rely on the default tokenizer in SQLite, Unicode61.

We recommend using [Natural](https://naturalnode.github.io/natural/) for [`stopWords`](https://github.com/NaturalNode/natural/tree/791df0bb8011c6caa8fc2a3a00f75deed4b3a855/lib/natural/util) and [`stem()`](https://github.com/NaturalNode/natural/tree/791df0bb8011c6caa8fc2a3a00f75deed4b3a855/lib/natural/stemmers).

**Example**

```typescript
import * as utilities from "@radically-straightforward/utilities";
import natural from "natural";

console.log(
  utilities.tokenize(
    "For my peanuts allergy peanut butter is sometimes used.",
    {
      stopWords: new Set(
        natural.stopwords.map((stopWord) => utilities.normalizeToken(stopWord)),
      ),
      stem: (token) => natural.PorterStemmer.stem(token),
    },
  ),
);
// =>
// [
//   { token: 'peanut', tokenIsStopWord: false, start: 7, end: 14 },
//   { token: 'allergi', tokenIsStopWord: false, start: 15, end: 22 },
//   { token: 'peanut', tokenIsStopWord: false, start: 23, end: 29 },
//   { token: 'butter', tokenIsStopWord: false, start: 30, end: 36 },
//   { token: 'sometim', tokenIsStopWord: false, start: 40, end: 49 },
//   { token: 'us', tokenIsStopWord: false, start: 50, end: 54 }
// ]
```

#### `normalizeToken()`

```typescript
export function normalizeToken(token: string): string;
```

Normalize a token for `tokenize()`. It removes accents, for example, turning `ú` into `u`. It lower cases, for example, turning `HeLlO` into `hello`.

**References**

- https://stackoverflow.com/a/37511463

#### `highlight()`

```typescript
export function highlight(
  text: string,
  search: Set<string>,
  {
    prefix = false,
    start = `<span class="highlight">`,
    end = `</span>`,
    ...tokenizeOptions
  }: {
    prefix?: boolean;
    start?: string;
    end?: string;
  } & Parameters<typeof tokenize>[1] = {},
): string;
```

Highlight the `search` terms in `text`. Similar to [SQLite’s `highlight()` function](https://www.sqlite.org/fts5.html#the_highlight_function), but because it’s implemented at the application level, it can work with `text` including markup by parsing the markup into DOM and traversing the DOM using `highlight()` on each [Text Node](https://developer.mozilla.org/en-US/docs/Web/API/Text).

`search` is the `token` part of the value returned by `tokenize()`.

**Example**

```typescript
import * as utilities from "@radically-straightforward/utilities";
import natural from "natural";

const stopWords = new Set(
  natural.stopwords.map((stopWord) => utilities.normalizeToken(stopWord)),
);

console.log(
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
);
// => `For my <span class="highlight">peanuts</span> allergy <span class="highlight">peanut</span> butter is sometimes used.`
```

#### `snippet()`

```typescript
export function snippet(
  text: string,
  search: Set<string>,
  {
    surroundingTokens = 5,
    ...highlightOptions
  }: {
    surroundingTokens?: number;
  } & Parameters<typeof highlight>[2] = {},
): string;
```

Extract a snippet from a long `text` that includes the `search` terms.

**Example**

```typescript
import * as utilities from "@radically-straightforward/utilities";
import natural from "natural";

const stopWords = new Set(
  natural.stopwords.map((stopWord) => utilities.normalizeToken(stopWord)),
);

console.log(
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
);
// => `… work in restaurants? For my <span class="highlight">peanuts</span> allergy <span class="highlight">peanut</span> butter is sometimes …`
```

#### `reciprocalRankFusion()`

```typescript
export function reciprocalRankFusion(...arrays: any[][]): any[];
```

Merge multiple ranked lists into a single ranked list using [Reciprocal Rank Fusion](https://dl.acm.org/doi/10.1145/1571941.1572114). The `arrays` are expected to be sorted in descending order of relevance, for example, the first element is the most relevant and the last element is the least relevant.

#### `emailRegExp`

```typescript
export const emailRegExp: RegExp;
```

A regular expression that matches valid email addresses. This regular expression is more restrictive than the RFC—it doesn’t match some email addresses that technically are valid, for example, `example@localhost`. But it strikes a good tradeoff for practical purposes, for example, signing up in a web application.

#### `Intern`

```typescript
export type Intern<Type> = Readonly<
  Type & {
    [internSymbol]: true;
  }
>;
```

Utility type for `intern()`.

#### `InternInnerValue`

```typescript
export type InternInnerValue =
  | string
  | number
  | bigint
  | boolean
  | symbol
  | undefined
  | null
  | Intern<unknown>;
```

Utility type for `intern()`.

#### `intern()`

```typescript
export function intern<
  Type extends
    | Array<InternInnerValue>
    | {
        [key: string]: InternInnerValue;
      },
>(value: Type): Intern<Type>;
```

[Interning](<https://en.wikipedia.org/wiki/Interning_(computer_science)>) a value makes it unique across the program, which is useful for checking equality with `===` (reference equality), using it as a key in a `Map`, adding it to a `Set`, and so forth:

```typescript
import { intern as $ } from "@radically-straightforward/utilities";

[1] === [1]; // => false
$([1]) === $([1]); // => true

{
  const map = new Map<number[], number>();
  map.set([1], 1);
  map.set([1], 2);
  map.size; // => 2
  map.get([1]); // => undefined
}

{
  const map = new Map<utilities.Intern<number[]>, number>();
  map.set($([1]), 1);
  map.set($([1]), 2);
  map.size; // => 1
  map.get($([1])); // => 2
}

{
  const set = new Set<number[]>();
  set.add([1]);
  set.add([1]);
  set.size; // => 2
  set.has([1]); // => false
}

{
  const set = new Set<utilities.Intern<number[]>>();
  set.add($([1]));
  set.add($([1]));
  set.size; // => 1
  set.has($([1])); // => true
}
```

> **Note:** We recommend that you alias `intern as $` when importing it to make your code less noisy.

> **Node:** Inner values must be either primitives or interned values themselves, for example, `$([1, $({})])` is valid, but `$([1, {}])` is not.

> **Node:** Currently only arrays (tuples) and objects (records) may be interned. In the future we may support more types, for example, `Map`, `Set`, regular expressions, and so forth.

> **Note:** You must not mutate an interned value. Interned values are [frozen](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/freeze) to prevent mutation.

> **Note:** Interning a value is a costly operation which grows more expensive as you intern more values. Only intern values when really necessary.

> **Note:** Interned objects do not preserve the order of the attributes: `$({ a: 1, b: 2 }) === $({ b: 2, a: 1 })`.

> **Note:** The pool of interned values is available as `intern.pool`. The interned values are kept with `WeakRef`s to allow them to be garbage collected when they aren’t referenced anywhere else anymore. There’s a `FinalizationRegistry` at `intern.finalizationRegistry` that cleans up interned values that have been garbage collected.

**Related Work**

**[JavaScript Records & Tuples Proposal](https://github.com/tc39/proposal-record-tuple)**

A proposal to include immutable objects (Records) and immutable arrays (Tuples) in JavaScript. This subsumes most of the need for `intern()`.

It includes a [polyfill](https://github.com/bloomberg/record-tuple-polyfill) which works very similarly to `intern()` but requires different functions for different data types.

**[`collections-deep-equal`](https://www.npmjs.com/package/collections-deep-equal)**

A previous solution to this problem which took a different approach: Instead of interning the values and allowing you to use JavaScript’s `Map`s and `Set`s, `collections-deep-equal` extends `Map`s and `Set`s with a different notion of equality.

`collections-deep-equal` doesn’t address the issue of comparing values with `===` (reference equality).

`collections-deep-equal` does more work on every manipulation of the data structure, for example, when looking up a key in a `Map`, so it may be slower.

`collections-deep-equal` has different intern pools for each `Map` and `Set` instead of `intern()`’s single global intern pool, which may be advantageous because smaller pools may be faster to traverse.

**[Immutable.js](https://www.npmjs.com/package/immutable), [`collections`](https://www.npmjs.com/package/collections), [`mori`](https://www.npmjs.com/package/mori), [TypeScript Collections](https://www.npmjs.com/package/typescript-collections), [`prelude-ts`](https://www.npmjs.com/package/prelude-ts), [`collectable`](https://www.npmjs.com/package/collectable), and so forth**

Similar to `collections-deep-equal`, these libraries implement their own data structures instead of relying on JavaScript’s `Map`s and `Set`s. Some of them go a step further and add their own notions of objects and arrays, which requires you to convert your values back and forth, may not show up nicely in the JavaScript inspector, may be less ergonomic to use with TypeScript, and so forth.

The advantage of these libraries over interning is that they may be faster.

**[`immer`](https://www.npmjs.com/package/immer) and [`icepick`](https://www.npmjs.com/package/icepick)**

Introduce a new way to create values based on existing values.

**[`seamless-immutable`](https://www.npmjs.com/package/seamless-immutable)**

Modifies existing values more profoundly than freezing.

**[`es6-array-map`](https://www.npmjs.com/package/es6-array-map), [`valuecollection`](https://www.npmjs.com/package/valuecollection), [`@strong-roots-capital/map-objects`](https://www.npmjs.com/package/@strong-roots-capital/map-objects), and so forth**

Similar to `collections-deep-equal` but either incomplete, or lacking type definitions, and so forth.

**Other**

- <https://2ality.com/2015/01/es6-maps-sets.html#why-can’t-i-configure-how-maps-and-sets-compare-keys-and-values%3F>
- <https://stackoverflow.com/questions/21838436/map-using-tuples-or-objects>
- <https://esdiscuss.org/topic/maps-with-object-keys>
- <https://medium.com/@modernserf/the-tyranny-of-triple-equals-de46cc0c5723>
- <https://medium.com/@modernserf/the-tyranny-of-triple-equals-de46cc0c5723>
- <https://twitter.com/swannodette/status/1067962983924539392>
- <https://gist.github.com/modernserf/c000e62d40f678cf395e3f360b9b0e43>

#### `setInterval()`

```typescript
export function setInterval(
  {
    duration,
    firstRun = "async",
    onStop = () => {},
  }: {
    duration: number;
    firstRun?: "sync" | "async" | "delayed";
    onStop?: () => void | Promise<void>;
  },
  function_: () => void | Promise<void>,
): {
  run: () => Promise<void>;
  stop: () => Promise<void>;
};
```

> **Note:** This is a lower level utility. See `@radically-straightforward/node`’s and `@radically-straightforward/javascript`’s extensions to `setInterval()` that are better suited for their specific environments.

JavaScript’s `setInterval()` and `utilities.setInterval()` are different in the following ways:

1. In JavaScript’s `setInterval()`, the interval starts counting when the `function_` **starts** running, so if the `function_` takes too long to run, then there may be multiple runs of `function_` happening at the same time:

   ```
   Interval:  |--------------|--------------|...
   Execution: |-------------------|
                             |-------------------|
                                            |-------------------|
   ```

   In `utilities.setInterval()`, the interval starts counting when `function_` **ends** running, so there’s always at most one run of `function_` happening at any given time:

   ```
   Interval:               |--------------|            |--------------|
   Execution: |------------|              |------------|              ...
   ```

2. You may use `interval.run()` to force the `function_` to run right away. If the `function_` is already running, calling `interval.run()` schedules it to run again:

   ```
   interval.run():                     ↓                                ↓ ↓ ↓
   Interval:                    |------XXXXXXXX|    |--------------|                         ...
   Execution:      |------------|      |------------|              |------------|------------|
   ```

3. You may use `interval.stop()` to stop the interval. If the `function_` is in the middle of running, it will finish, but it will not be scheduled to run again. This is similar to how an HTTP server may terminate gracefully by stopping accepting new requests but finishing responding to existing requests. After a job has been stopped, you may not `interval.run()` it again (calling `interval.run()` has no effect).

   ```
   interval.stop():                 ↓
   Interval:               |--------XXXXXXX|
   Execution: |------------|


   interval.stop():                             ↓
   Interval:               |--------------|
   Execution: |------------|              |------------|
   ```

4. We introduce a random variance of 10% on top of the given `duration` to avoid the `function_`s from different processes of the same kind from starting at the same time and overloading the machine.

#### `timeout()`

```typescript
export async function timeout<Type>(
  duration: number,
  function_: () => Promise<Type>,
): Promise<Type>;
```

Run the given `function_` up to the timeout. If the timeout is reached, the returned promise rejects, but there is no way to guarantee that the `function_` execution will stop.

#### `throttle()`

```typescript
export function throttle(
  function_: () => void | Promise<void>,
): (() => Promise<void>) & {
  promise: Promise<void>;
};
```

Ensures that the given `function_` is running at most once at any given moment.

If the function is called only once, it runs immediately (this is different from Lodash’s [`debounce()`](https://lodash.com/docs/4.17.15#debounce) and [`throttle()`](https://lodash.com/docs/4.17.15#throttle) that can include a waiting time—the timing of `utilities.throttle()` is based on how long the `function_` takes to finish):

```
Calls:     ↓
Execution: |------|
```

If the function is called multiple times, it’s scheduled to rerun **once** after completion (this is different from enqueuing the function calls, which would run the function three times instead of twice in the following example):

```
Calls:     ↓ ↓ ↓
Execution: |------|----|
```

This is useful, for example, for an autocomplete feature in which an event listener of the `input` event `fetch()`es from the server.

There’s a promise available under the `.promise` property of the returned value that resolves when there’s no `function_` running. It’s useful to synchronize actions that must wait on the `function_` to be over.

<!-- DOCUMENTATION END: ./source/index.mts -->
