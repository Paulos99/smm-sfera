# Graph Report - workspace  (2026-11-29)

## Corpus Check
- 27 files · ~26,853 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 2 file(s) not represented in the graph (top: (none) 2)

## Summary
- 188 nodes · 275 edges · 12 communities (9 shown, 3 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 1 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9370d4d9`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- app/page.tsx
- CookieConsent.tsx
- compilerOptions
- deploy
- cookieConsent.ts
- pages.yml
- Home
- create-github-repo.py
- postcss.config.mjs
- scripts

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 16 edges
2. `Home()` - 11 edges
3. `asset()` - 9 edges
4. `next` - 9 edges
5. `YandexMetrika()` - 7 edges
6. `react` - 7 edges
7. `CookieConsent()` - 6 edges
8. `CookieSettingsButton()` - 6 edges
9. `onCookieConsentChange()` - 6 edges
10. `submitLead()` - 6 edges

## Surprising Connections (you probably didn't know these)
- `HeroesPage()` --calls--> `asset()`  [EXTRACTED]
  app/heroes/page.tsx → lib/asset.ts
- `Home()` --calls--> `ArsenalLogoRain()`  [EXTRACTED]
  app/page.tsx → components/ArsenalLogoRain.tsx
- `Home()` --calls--> `CookieSettingsButton()`  [EXTRACTED]
  app/page.tsx → components/CookieConsent.tsx
- `Home()` --calls--> `asset()`  [EXTRACTED]
  app/page.tsx → lib/asset.ts
- `Home()` --calls--> `isWeakDevice()`  [EXTRACTED]
  app/page.tsx → lib/weakDevice.ts

## Import Cycles
- None detected.

## Communities (12 total, 3 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.08
Nodes (32): eslintConfig, dependencies, lenis@^1.3.26, lucide-react@^0.544.0, next@16.2.6, react@19.2.6, react-dom@19.2.6, devDependencies (+24 more)

### Community 1 - "app/page.tsx"
Cohesion: 0.11
Nodes (25): HeroesPage(), arsenalIcons, signalIcons, whyIcons, ArsenalLogoRain(), Body, Agent, agents (+17 more)

### Community 2 - "CookieConsent.tsx"
Cohesion: 0.14
Nodes (9): metadata, metadata, Paragraphs(), PoliciesPage(), metadata, CookieSettingsButton(), resetCookieConsent(), nextConfig (+1 more)

### Community 3 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 4 - "deploy"
Cohesion: 0.12
Nodes (18): runs-on, steps, environment, needs, runs-on, steps, name, url (+10 more)

### Community 5 - "cookieConsent.ts"
Cohesion: 0.12
Nodes (20): jsonLd, metadata, RootLayout(), CookieConsent(), clearYandexMetrikaData(), loadYandexMetrika(), MetrikaWindow, YANDEX_METRIKA_ID (+12 more)

### Community 6 - "pages.yml"
Cohesion: 0.15
Nodes (12): concurrency, cancel-in-progress, group, name, on, push, workflow_dispatch, permissions (+4 more)

### Community 7 - "Home"
Cohesion: 0.24
Nodes (8): AgentCard(), Home(), submitBrief(), toggleTeam(), formatLeadEmailFields(), leadInbox(), officialContactEmail(), submitLead()

### Community 11 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, start

## Knowledge Gaps
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `CookieConsent.tsx` to `package.json`, `app/page.tsx`, `cookieConsent.ts`?**
  _High betweenness centrality (0.115) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.08021390374331551 - nodes in this community are weakly interconnected._
- **Why does `react` connect `app/page.tsx` to `package.json`, `CookieConsent.tsx`, `cookieConsent.ts`?**
  _High betweenness centrality (0.085) - this node is a cross-community bridge._
- **Should `app/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11491935483870967 - nodes in this community are weakly interconnected._
- **Should `CookieConsent.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1437908496732026 - nodes in this community are weakly interconnected._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
- **Should `deploy` be split into smaller, more focused modules?**
  _Cohesion score 0.11764705882352941 - nodes in this community are weakly interconnected._