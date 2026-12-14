# design-guard

Multi-framework AI-era Design System Governance, AST Codemod Migration CLI, MCP Registry Server, and Interactive Playground.

Supports **React**, **Next.js**, **React Native**, **Svelte**, **Vue**, **Swift (SwiftUI)**, and **Kotlin (Jetpack Compose)**.

## Monorepo Architecture

- `packages/core` — `@design-guard/core`: Token registry, rule engine, config loader, deterministic AST patcher, and pluggable LLM fallback.
- `packages/adapter-react-family` — React, Next.js, and React Native AST adapter (`ts-morph`). *(Phase 2)*
- `packages/adapter-svelte` — Svelte 3/4/5 AST adapter (`svelte/compiler`). *(Phase 2)*
- `packages/adapter-vue` — Vue 2/3 SFC AST adapter (`@vue/compiler-sfc`). *(Phase 2)*
- `packages/adapter-native` — Swift & Kotlin AST adapter (`web-tree-sitter`). *(Phase 2)*
- `packages/mcp-server` — Model Context Protocol (MCP) server + constrained AI component generator. *(Phase 3)*
- `packages/cli` — `design-guard` CLI (`init`, `check`, `migrate`, `mcp`, `ui`). *(Phase 3/4)*
- `apps/dashboard` — Interactive Web UI & AST Playground. *(Phase 4)*

## Development

```bash
npm install
npm run build
npm test
```
