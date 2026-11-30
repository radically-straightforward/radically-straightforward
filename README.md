# Radically Straightforward

**🛠️ A cohesive toolkit for building web applications**

## Installation

```console
$ npm install radically-straightforward
```

## Overview

Radically Straightforward is a collection of tools that support many parts of web development, from querying the database, to updating pages in real-time, to packaging the application for distribution, and everything in between.

The guiding principle that brings Radically Straightforward together is that things should be as straightforward to understand as possible. Not always **easy**, not always **simple**, but **straightforward**.

Radically Straightforward was born from tools that I developed for [Courselore](https://courselore.org/), a communication platform for instructors and students in university courses.

I wanted undergraduate students to be able to understand the codebase and contribute to it as fast as possible. I’m happy to report that I realized this vision with Radically Straightforward—the feedback from students has been overwhelmingly positive.

At the same time, Courselore is a real-world application, going way beyond a toy project for pedagogical purposes.

For many aspects of web development I could find tools that would strike a great balance between being straightforward to understand and ready for real-world use. In those cases, what Radically Straightforward brings to the table is curating these tools and making them work great together.

But for some aspects of web development I could **not** find tools that were straightforward to use. Not really. So I took the **radical** approach of building them.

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
