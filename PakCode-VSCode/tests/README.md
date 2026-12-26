# Grammar tests

Run from the source root with Node.js. These packages are only used by the local tests. The .vsix contains the grammar, snippets, icons, metadata and readme.

~~~sh
npm install --no-save --ignore-scripts vscode-textmate vscode-oniguruma
node tests/grammar.cjs
~~~

You may pass paths to .pakc files after the test filename for extra coverage.
The tests check individual scopes as well as termination of multilined rules.
