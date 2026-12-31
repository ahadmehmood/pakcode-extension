# Pak Code for Visual Studio Code

Write `.pakc` files with syntax highlighting, snippets and comment shortcuts that follow your VS Code theme.

[VSIX package · 2.0.0](./pakcode-language-2.0.0.vsix) · [Source](./PakCode-VSCode/) · [Editing and build guide](./PakCode-VSCode/README.md)

## Install the extension

1. Open the [VSIX file](./pakcode-language-2.0.0.vsix) and select **Download raw file**.
2. In VS Code, press **Ctrl+Shift+P** and choose **Extensions: Install from VSIX...**.
3. Select the downloaded file and open `main.pakc`. Look for **PakCode** in the status bar.

If the editor shows **Plain Text**, press **Ctrl+K**, then **M**, and select **PakCode**.

## Try a snippet

Type `say`, press **Ctrl+Space**, and choose the snippet. Use **Tab** to move through its fields. Try `func` for a function or `ifelse` for a conditional.

The extension provides editor support. To check a program, install the appropriate compiler separately.

| Compiler | Check a file |
| --- | --- |
| PakCode Native 0.1 | `pakc-native check main.pakc` |
| Pak Code 3.4 | `pakc check main.pakc` |

## Contribute

Open [PakCode-VSCode](./PakCode-VSCode/) in VS Code and press **F5** to test changes in an Extension Development Host. For a highlighting issue, include your editor version, theme and a short example.

[Ask the Pak Technologies community](https://github.com/orgs/Pak-Technologies/discussions/categories/q-a)
