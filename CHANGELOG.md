# Changelog

All notable changes to **design-guard** are documented in this file.

## [0.1.0] - 2026-12-14

### Added
- `@design-guard/core`: Token registry (`colors`, `spacing`, `radii`, `typography`), config loader, reverse-offset-safe patcher, pluggable LLM fallback, and `DesignGuardEngine`.
- `@design-guard/adapter-react-family`: `ts-morph` AST governance, a11y, SSR-safety, and migration codemods for **React**, **Next.js (14 → 16)**, and **React Native (0.74 → 0.84)**.
- `@design-guard/adapter-svelte`: `svelte/compiler` AST checks and **Svelte 3/4 → 5 Runes** (`$props()`, `$derived()`) codemods.
- `@design-guard/adapter-vue`: `@vue/compiler-sfc` AST checks (`v-for` `:key`, `img` alt) and **Vue 2 `.sync` → Vue 3 `v-model:`** codemod.
- `@design-guard/adapter-native`: `web-tree-sitter` WASM AST checks and codemods for **Swift (SwiftUI)** and **Kotlin (Jetpack Compose Material 2 → 3)**.
- `@design-guard/mcp-server`: MCP stdio server (`list_design_tokens`, `list_components`, `check_code`, `migrate_code`, `generate_guarded_component`).
- `design-guard` CLI: `init`, `check`, `migrate`, `mcp`, and `ui` commands.
- `@design-guard/dashboard`: Interactive Web Studio & AST Playground.
