# PakCode Language

Open a .pakc file in VS Code and look for **PakCode** in the status bar.
This local extension uses your editor theme. It has no executable extension
code, compiler, terminal commands, network requests or runtime dependencies.

## Install

Press Ctrl+Shift+P, choose **Extensions: Install from VSIX...**, select the
downloaded .vsix and open a .pakc file. If a file is marked Plain Text,
press Ctrl+K then M and select PakCode. If another language was manually
assigned to .pakc, change the file association to pakcode.

## Editing

- Type a prefix, press Ctrl+Space and choose the snippet. Tab moves between fields.
- Try pkmain, make, makemut, get, geti, toint, say, sayf, func, ifelse,
  when, for, while, loop and borrow with PakCode Native 0.1 or Pak Code 3.4.
- For Pak Code 3.4 use match, use, add, pkchoice and pkui. The add example
  needs a sibling hello.pakc exporting check.
- Ctrl+/ toggles line comments. Region markers use // #region and // #endregion.
- The grammar recognizes formatted and raw strings, lifetimes, comments,
  library imports, generics, references, methods and user functions.

Highlighting does not validate a program. In VS Code's terminal run
**pakc-native check main.pakc** for the native subset or **pakc check main.pakc**
for the full 3.4 compiler. Change check to run to execute trusted code.

## Maintenance

The identifier pakcode-local.pakcode-language is the same as in version 1.1.
Edit syntaxes/pakcode.tmLanguage.json, snippets/pakcode.json or
language-configuration.json in the source folder. Press F5 there to test
in an Extension Development Host. For a local package run the following
from the extension root with the VS Code extension packaging tool installed.

~~~sh
vsce package --no-dependencies --allow-missing-repository
~~~
