# Агенты в репозитории сайта СММ СФЕРА

Сайт https://smmsfera.ru. Код продукта — этот репозиторий. Внутренняя платформа агентства — отдельный репозиторий https://github.com/Paulos99/smm-sfera-platform. Общих модулей нет, связь описана в `specs/000-current-state/spec.md`.

Общие правила команды: репозиторий `Paulos99/grokbot-handover`, файл `AGENTS.md`, конституция `.specify/memory/constitution.md`. В этом проекте те же принципы записаны в `.specify/memory/constitution.md`.

## Перед задачей

1. Прочитать `graphify-out/GRAPH_REPORT.md`.
2. Прочитать `specs/000-current-state/spec.md` и спеку той фичи, которую берёте в работу.
3. Для вопроса по коду смотреть граф: `graphify query`, `graphify path`, `graphify explain` (правило `.cursor/rules/graphify.mdc`).

## Новая работа

Только так, по шагам, каждый шаг смотреть перед следующим:

`/speckit-specify` → `/speckit-plan` → `/speckit-tasks` → `/speckit-implement`

`specs/000-current-state/tasks.md` — реестр долгов, не очередь на implement. Юридические тексты, получателя заявки и счётчик Метрики без отдельной спеки не менять.

## После крупных правок кода

Пересобрать граф из корня:

```bash
graphify update .
```

Полная пересборка кода без ключа LLM:

```bash
graphify extract . --code-only
```

Семантика markdown и картинок в этой среде не строилась: нет `GEMINI_API_KEY` / `GOOGLE_API_KEY`. Не подставлять другой ключ в репозиторий.

## Сборка и Pages

Деплой: `.github/workflows/pages.yml`, артефакт `out/` после `npm run build`. Каталоги `.specify/`, `specs/`, `.cursor/`, `graphify-out/` в `out/` не копировать и в `public/` не класть.

Секреты не коммитить. `public/config.js`, `.env`, `.env.*` остаются в `.gitignore`.

## Граф и Spec Kit

- Конституция: `.specify/memory/constitution.md`
- Скиллы Spec Kit: `.cursor/skills/speckit-*/SKILL.md`
- Скилл Graphify: `.cursor/skills/graphify/SKILL.md` (официальный файл из пакета `graphifyy`, рядом `references/`)
