# План: зафиксировать текущее состояние, не меняя сайт

**Branch**: `000-current-state` | **Date**: 2026-11-29 | **Spec**: [spec.md](spec.md)

**Input**: ретроспектива `Paulos99/smm-sfera`. План описывает, как устроен репозиторий и что добавлено вокруг кода. Реализации продукта в этом плане нет.

## Summary

Сайт уже собран и деплоится на GitHub Pages. Эта ветка добавляет Spec Kit (`.specify/`, скиллы `.cursor/skills/speckit-*`), конституцию, ретро-спеку и граф Graphify (`graphify-out/`). Файлы `app/`, `components/`, `lib/`, `data/`, `public/`, `docs/legal/` и workflow Pages не переписывались. `specify init --here --force --integration cursor-agent` прогнан на чистом дереве; `git diff` по уже отслеживаемым файлам после init был пуст.

## Technical Context

**Language/Version**: TypeScript 5.9, React 19.2.6, Next.js 16.2.6. В workflow Node 22. В `package.json` engines `>=20`.

**Primary Dependencies**: next, react, react-dom, lenis, lucide-react, tailwindcss 4 (`@tailwindcss/postcss`). Серверных SDK нет.

**Storage**: нет базы. Заявка уходит на FormSubmit. Выбор cookie — `localStorage` браузера. Контент главной — `data/home.ts`. Юридические тексты — JSON.

**Testing**: автоматических тестов в репозитории нет. Проверка этой ветки — `npm run build` и просмотр, что в `out/` лежат страницы сайта и не лежат новые служебные каталоги.

**Target Platform**: статический хостинг GitHub Pages, домен smmsfera.ru (`public/CNAME`).

**Project Type**: маркетинговый лендинг, static export.

**Performance Goals**: в коде отдельных числовых SLO нет. Lenis отключается при `prefers-reduced-motion`, грубом указателе и эвристике `isWeakDevice()`.

**Constraints**: не менять тексты, форму, Метрику и юридические JSON в инфраструктурной ветке. Не коммитить секреты. Не публиковать служебные папки через Pages.

**Scale/Scope**: четыре маршрута (`/`, `/policies`, `/privacy`, `/heroes`), одна форма, один счётчик Метрики.

## Constitution Check

- I. Сайт остаётся static export, workflow по-прежнему заливает `out/`.
- II. Получатель заявки, публичные контакты и условие согласия не менялись.
- III. Юридические файлы не редактировались. Расхождения записаны как долг.
- IV. Секреты не добавлялись. Общие правила команды внесены в конституцию проекта.
- V. Спека и граф лежат в репозитории. Новые продуктовые изменения после этой ветки идут через `/speckit-specify` → plan → tasks → implement.

## Структура репозитория

```text
app/                страницы и глобальные стили
components/         баннер cookie, Метрика, дождь логотипов арсенала
data/               тексты главной, политика, согласие, получатель заявки
lib/                asset, cookie, submitLead, weakDevice
docs/legal/         внутренние заметки по комплаенсу (часть устарела относительно кода)
public/             статика, CNAME, sitemap, robots, подтверждения поисковиков
.github/workflows/  Deploy GitHub Pages
.specify/           Spec Kit: конституция, шаблоны, скрипты
.cursor/skills/     скиллы speckit-* и graphify
.cursor/rules/      graphify.mdc от `graphify install --platform cursor`
specs/000-current-state/   эта ретро-спека, план, долги
graphify-out/       граф кода (AST, без семантики документов)
```

## Как уходит деплой

1. Push в `main` запускает `pages.yml` (этот PR сам по себе деплой не включает: триггер — только `main`).
2. `npm ci` и `npm run build` пишут статический сайт в `out/`.
3. Артефакт Pages — содержимое `out/`, не корень репозитория.
4. Поэтому `.specify/`, `specs/`, `graphify-out/`, `.cursor/` на smmsfera.ru не публикуются, пока их никто не копирует в `public/` или `app/`.

`tsconfig.json` исключает `graphify-out`, `.specify` и `specs`, чтобы служебные файлы не попали в проверку типов. ESLint их тоже игнорирует. Логика компонентов от этих двух правок не зависит.

## Граф

Команда сборки графа в этой ветке: `graphify extract . --code-only`. Так Graphify индексирует код локальным AST и не ходит в LLM. `.graphifyignore` отсекает `node_modules`, `.next`, `out`, `public/`, шрифты, `package-lock.json`, а также `.specify/`, `.cursor/` и `specs/`, чтобы скрипты Spec Kit не забивали узлы сайта. Документы и картинки в граф не входят. Семантический проход по markdown и картинкам требует ключ Gemini (`GEMINI_API_KEY` или `GOOGLE_API_KEY`) либо ручной разбор агентом. Ключа в среде не было, выдумывать рёбра по документам не стали. Имена сообществ остались `Community N`: без ключа подписи LLM не ставились (`cluster-only --no-label`).

Повтор после крупных правок кода: `graphify update .` (AST, без ключа) или снова `graphify extract . --code-only`.

## Что сознательно не делалось

- Не запускался `/speckit-implement` по долгам.
- Не ставился git-hook Graphify.
- Не менялись `data/lead-mail.json`, политика, счётчик, тексты главной.
- Платформа в этот репозиторий не копировалась.

## Долги

Открытый список с файлами — [tasks.md](tasks.md). Это реестр, не очередь реализации. Пункты без новой спеки не выполнять.
