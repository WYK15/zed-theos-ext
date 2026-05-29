# Zed Logos

Local Zed language extension for Logos/Theos source files.

## Features

- Recognizes Logos/Theos files with `.x`, `.xm`, and `.xi` suffixes.
- Provides `//` line comment support.
- Auto-closes and matches `{}`, `[]`, and `()` pairs.
- Highlights common Logos directives and expressions, including `%hook`,
  `%hookf`, `%group`, `%subclass`, `%property`, `%new`, `%ctor`, `%dtor`,
  `%end`, `%orig`, `%init`, and `%c(...)`.
- Highlights preprocessor directives, comments, strings, numbers, operators,
  identifiers, Objective-C method selectors, and function-like calls.
- Adds outline entries for hooks, groups, subclasses, Objective-C-style method
  definitions, and function-like statements.
- Adds block indentation and method/block text objects.

## Current Limitations

- No LSP, autocomplete, diagnostics, formatting, build integration, or Theos
  project management.
- The grammar is intentionally permissive for mixed Logos, Objective-C, C, and
  C++ source; it does not provide full Objective-C semantic parsing.

## Install for Development

1. Open Zed.
2. Run `zed: install dev extension` from the command palette.
3. Select this `zed-logos` directory.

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
