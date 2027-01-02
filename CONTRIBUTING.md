# Contributing to grammY

First of all, thanks for your interest in helping out!
We appreciate any kind of support, be it small bug fixes, large feature contributions, or even just if you drop us a message with some constructive criticism on how grammY can be improved for your use case.
This library would not be possible without you.

We believe it is a strength of grammY to provide an integrated experience to its users.
Important plugins have a dedicated page right inside the main documentation, and they are published under @grammyjs both on GitHub and on npm.
If you have a good idea, don't hesitate to tell us in the group chat!
We can grant you access to the GitHub Organization, so you can get a dedicated repository under our name, and publish your code as an official plugin of grammY.
You will be responsible for maintaining it.

## What Can I Do?

In short: anything you find useful!

If you’re unsure whether your changes are welcome, open an issue on GitHub or preferably ask in the [Telegram chat](https://t.me/grammyjs).

In case you’d like to get some inspiration what we're working on, we have

- a [long list of issues across all repositories](https://github.com/issues?q=sort%3Aupdated-desc+is%3Aissue+is%3Aopen+archived%3Afalse+user%3Agrammyjs), and
- an [issue with plugin ideas](https://github.com/grammyjs/grammY/issues/110).

There’s usually also a [pinned issue](https://github.com/grammyjs/grammY/issues) which tells you what the next release is about.

## A Few Words on Runtimes

grammY supports Node.js, Deno, and other JavaScript runtimes from the same code base.
You only need Node.js to work on it.
We use [Vite+](https://viteplus.dev) for formatting, linting, type checking, and testing.
CI additionally runs the tests on Deno.

## How to Contribute

There are several areas of contributions, and they have different ways to get you started.

- **Docs.**
  You can always just edit the documentation by clicking the link at the bottom of the respective page.
  This will open a pull request on GitHub.
  (Related: [docs contribution guide](https://github.com/grammyjs/website/blob/main/CONTRIBUTING.md))
- **Core.**
  We are happy to take pull requests of any kind against the core code base of grammY.
  If you're unsure whether or not your work goes in the right direction, simply ask about it in an issue or in the [Telegram chat](https://telegram.me/grammyjs).
- **Plugins.**
  There are both official plugins and third-party plugins.
  Our official plugins need to be of high quality (100 % TypeScript, ES6, Deno support, signed commits, docs that are on par with grammY, semver, etc).
  Third-party plugins are independent and anyone can do them however they want.
  If a third-party plugin was to be listed on the website, some docs would be nice.
- **Storage adapters.**
  Please send a message to the [group chat](https://telegram.me/grammyjs) if you want to create an official storage adapter for the [session plugin](https://grammy.dev/plugins/session.html).
  All storage adapters are collected in [this repo](https://github.com/grammyjs/storages).
  You can simply open a pull request to add a new adapter.
  Consider checking out an existing implementation to make your life easier, e.g. [this one](https://github.com/grammyjs/storage-firestore/blob/main/src/index.ts).
- **Issues, bugs, and everything else.**
  We're happy to hear from you if you want to report a bug, request a feature, or contribute anything else—also if it is not code.
  There are no technical steps to this.

### Working on the Core of grammY

If you want to read or modify grammY's code, you can do the following.

1. Install Node.js 26 or newer from <https://nodejs.org>.
2. Clone this repo.
3. Run `npm install` in the root directory of the repo.
4. If you use VS Code, install the recommended extension.

You are now ready to work on grammY.
These are the most important commands.

- `npm run check` checks the formatting, the linting rules, and the types.
- `npm test` runs the tests.
- `npm run fix` formats the code and fixes linting issues.
- `npm run ok` runs all checks and tests.
  Make sure that it passes before you open a PR.

### Bot API Compatibility Updates

We keep a copy of the supported specification as an HTML file in the repo at `test/types.spec.html`.
The types at `src/types.ts` mirror it in exactly the same order and with the same wording.

Documentation strings differ in a few ways worth mentioning.

- Remarks about 32-bit, 52-bit, and 64-bit integers are removed.
  JavaScript only has 64-bit floats, so they only make sense for libraries in other programming languages.
- Remove `JSON-serialized`, as grammY handles serialisation internally.
- Escape `@` and `<` with a backslash outside of code.
  TSDoc gives them a special meaning.

The types themselves can also differ, although this is more rare.
This is mostly because the descriptions are often stricter than the type column, and we want to reflect this in the types.
Here are some examples:

- Fixed sets of values become literal types, including small ranges such as 1-6.
- Chats that can only be of one type become e.g. `Chat.Private`.
- Fields that are not supported in a certain place are omitted, e.g. `Omit<LoginUrl, "bot_username">`.
  Messages that never contain a reply become `Omit<Message, "reply_to_message">`.
- Use `ParseMode` and `LanguageCode` instead of `string` for parameters that accept them.

Once the types perfectly match the specification, the changes for the rest of the library should follow immediately from them.
Any place that leaves ambiguity should be discussed in [the group chat](https://t.me/grammyjs).

### Working on an Official Plugin of grammY

This works analogously to the grammY core development.

If you want to publish a new official plugin, a quick message in the [group chat](https://telegram.me/grammyjs) is enough and you will be granted the necessary permissions to work on a repository under the [@grammyjs](https://github.com/grammyjs) organization on GitHub, and to publish your plugin on npm.
You will be responsible for maintaining it, but perhaps other people will join in.
