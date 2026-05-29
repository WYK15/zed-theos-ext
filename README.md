# Zed Logos

Local Zed language extension for Logos/Theos source files.

## Install for Development

1. Open Zed.
2. Run `zed: install dev extension` from the command palette.
3. Select this `zed-logos` directory.

The extension recognizes `.x`, `.xm`, and `.xi` files.

## Grammar Development

```sh
cd grammars/logos
npm install
npm exec tree-sitter generate
npm exec tree-sitter test
```

`extension.toml` points at this repository as the Tree-sitter grammar source.
When changing `grammar.js`, regenerate the parser, commit the grammar change,
then update the grammar `rev` in `extension.toml` to that commit.
