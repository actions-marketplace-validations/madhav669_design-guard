# design-guard

**Multi-Framework AI-Era Design System Governance, AST Codemod Migration CLI, MCP Registry Server, and Interactive Playground.**

Built to stop AI-generated UI drift and automate deterministic framework migrations across **React**, **Next.js**, **React Native**, **Svelte**, **Vue**, **Swift (SwiftUI)**, and **Kotlin (Jetpack Compose)**.

## Supported Frameworks & Parsers

| Framework | AST Engine | Governance & A11y Checks | Deterministic Codemods |
| :--- | :--- | :--- | :--- |
| **React** | `ts-morph` (TS Compiler API) | Raw elements, hex/px tokens, `img` alt, `input` label, deprecated DS props | Deprecated prop renames, token var replacement |
| **Next.js** | `ts-morph` (TS Compiler API) | SSR `window`/`document`/`localStorage` guard, `next/image`, `next/link` | `'use client'` injection, `next/legacy/image` → `next/image`, `await cookies()`/`headers()` |
| **React Native** | `ts-morph` (TS Compiler API) | Raw `TouchableOpacity`/`Pressable`/`TextInput`, `accessibilityLabel`, hex tokens | Deprecated `AsyncStorage` import detection, DS prop normalization |
| **Svelte** | `svelte/compiler` | Raw elements, `img` alt, `<style>` & inline hex tokens | Svelte 3/4 → Svelte 5 Runes (`export let` → `$props()`, `$:` → `$derived()`) |
| **Vue** | `@vue/compiler-sfc` | Raw elements, `v-for` `:key`, `img` alt, `<style>` hex tokens | Vue 2 `.sync` → Vue 3 `v-model:prop`, token var replacement |
| **Swift** | `web-tree-sitter` (Swift WASM) | Raw `Button`/`TextField`, `Color` literals, `Image` `.accessibilityLabel` | `.foregroundColor` → `.foregroundStyle` |
| **Kotlin** | `web-tree-sitter` (Kotlin WASM) | Raw `Button`/`TextField`, `Color(0xFF...)`, `.dp` tokens, `Image` `contentDescription` | Material 2 → Material 3 import migration |

## Quick Start

```bash
npm install
npm run build
npm test
```

### CLI Commands

```bash
# Initialize design-guard.config.json
npx design-guard init

# Check a file or directory across all supported frameworks
npx design-guard check ./src
npx design-guard check ./src --json

# Migrate a file to a target version (preview or write in-place)
npx design-guard migrate ./src/Counter.svelte --framework svelte --to 5 --write
npx design-guard migrate ./app/page.tsx --framework nextjs --from 14 --to 16 --write

# Launch the interactive Web Studio & AST Playground
npx design-guard ui --port 4310

# Start the MCP stdio server for AI coding agents
npx design-guard mcp
```

### MCP Server Configuration

Add `design-guard` to your AI coding agent's MCP config so agents query live design tokens and validate generated components before writing them:

```json
{
  "mcpServers": {
    "design-guard": {
      "command": "npx",
      "args": ["design-guard", "mcp"]
    }
  }
}
```

## Monorepo Packages

- `packages/core` — `@design-guard/core`: Token registry, rule engine, config loader, reverse-offset-safe patcher, and pluggable LLM fallback.
- `packages/adapter-react-family` — React, Next.js, and React Native AST adapter.
- `packages/adapter-svelte` — Svelte 3/4/5 AST adapter.
- `packages/adapter-vue` — Vue 2/3 SFC AST adapter.
- `packages/adapter-native` — Swift & Kotlin Tree-sitter WASM AST adapter.
- `packages/mcp-server` — MCP stdio server + constrained AI component generator loop.
- `packages/cli` — `design-guard` CLI + local Dashboard API server.
- `apps/dashboard` — Vite + React 19 interactive AST Playground, Token Explorer, and AI Generator UI.
