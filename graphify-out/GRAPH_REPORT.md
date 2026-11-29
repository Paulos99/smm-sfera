# Graph Report - workspace  (2026-11-29)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 188 nodes · 275 edges · 11 communities (8 shown, 3 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 1 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b6c96d94`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Community 0
- Community 1
- Community 2
- Community 3
- Community 4
- Community 5
- Community 6
- Community 7
- Community 8
- Community 10

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 16 edges
2. `Home()` - 11 edges
3. `asset()` - 9 edges
4. `next` - 9 edges
5. `YandexMetrika()` - 7 edges
6. `react` - 7 edges
7. `CookieSettingsButton()` - 6 edges
8. `CookieConsent()` - 6 edges
9. `onCookieConsentChange()` - 6 edges
10. `submitLead()` - 6 edges

## Surprising Connections (you probably didn't know these)
- `HeroesPage()` --calls--> `asset()`  [EXTRACTED]
  app/heroes/page.tsx → lib/asset.ts
- `Home()` --calls--> `ArsenalLogoRain()`  [EXTRACTED]
  app/page.tsx → components/ArsenalLogoRain.tsx
- `Home()` --calls--> `asset()`  [EXTRACTED]
  app/page.tsx → lib/asset.ts
- `PoliciesPage()` --calls--> `asset()`  [EXTRACTED]
  app/policies/page.tsx → lib/asset.ts
- `Home()` --calls--> `isWeakDevice()`  [EXTRACTED]
  app/page.tsx → lib/weakDevice.ts

## Import Cycles
- None detected.

## Communities (11 total, 3 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.07
Nodes (37): eslintConfig, dependencies, lenis@^1.3.26, lucide-react@^0.544.0, next@16.2.6, react@19.2.6, react-dom@19.2.6, devDependencies (+29 more)

### Community 1 - "Community 1"
Cohesion: 0.11
Nodes (25): HeroesPage(), arsenalIcons, signalIcons, whyIcons, ArsenalLogoRain(), Body, Agent, agents (+17 more)

### Community 2 - "Community 2"
Cohesion: 0.10
Nodes (17): metadata, metadata, Paragraphs(), PoliciesPage(), metadata, CookieSettingsButton(), COOKIE_CONSENT_EVENT, COOKIE_CONSENT_KEY (+9 more)

### Community 3 - "Community 3"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 4 - "Community 4"
Cohesion: 0.12
Nodes (18): runs-on, steps, environment, needs, runs-on, steps, name, url (+10 more)

### Community 5 - "Community 5"
Cohesion: 0.20
Nodes (12): jsonLd, metadata, RootLayout(), CookieConsent(), clearYandexMetrikaData(), loadYandexMetrika(), MetrikaWindow, YANDEX_METRIKA_ID (+4 more)

### Community 6 - "Community 6"
Cohesion: 0.15
Nodes (12): concurrency, cancel-in-progress, group, name, on, push, workflow_dispatch, permissions (+4 more)

### Community 7 - "Community 7"
Cohesion: 0.24
Nodes (8): AgentCard(), Home(), submitBrief(), toggleTeam(), formatLeadEmailFields(), leadInbox(), officialContactEmail(), submitLead()

## Knowledge Gaps
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `Community 2` to `Community 0`, `Community 1`, `Community 5`?**
  _High betweenness centrality (0.115) - this node is a cross-community bridge._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.06747638326585695 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Community 1` to `Community 0`, `Community 2`, `Community 5`?**
  _High betweenness centrality (0.085) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.11491935483870967 - nodes in this community are weakly interconnected._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.09971509971509972 - nodes in this community are weakly interconnected._
- **Should `Community 3` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
- **Should `Community 4` be split into smaller, more focused modules?**
  _Cohesion score 0.11764705882352941 - nodes in this community are weakly interconnected._