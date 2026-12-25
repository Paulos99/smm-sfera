# Baseline: текущее состояние сайта smmsfera.ru

**Feature Branch**: `000-current-state`

**Created**: 2026-11-29

**Status**: Baseline. Это описание кода на `main` (`b6c96d9`, «SEO: метаданные главной, canonical, sitemap и JSON-LD») плюс инфраструктура Spec Kit и Graphify. Это не задание что-то менять на сайте.

**Input**: только файлы репозитория `Paulos99/smm-sfera`. Чего в коде нет, того в спеке нет.

## Назначение

Публичный лендинг маркетингового агентства «СММ СФЕРА» (в README: версия дизайнера Димы). Посетитель читает оффер, смотрит кейсы и команду, оставляет заявку. Юридические тексты лежат на `/policies`.

Репозиторий: https://github.com/Paulos99/smm-sfera

Канонический URL в коде: `https://smmsfera.ru` (`app/layout.tsx`, `public/CNAME`, `public/sitemap.xml`, `public/robots.txt`).

## Связь с платформой

У агентства два репозитория. Общей кодовой базы нет.

| Репозиторий | Что это по коду |
|---|---|
| `Paulos99/smm-sfera` (этот) | Публичный сайт. Next.js 16, `output: 'export'`, GitHub Pages, артефакт `out/`. Заявка уходит на FormSubmit из браузера (`lib/submitLead.ts`). |
| `Paulos99/smm-sfera-platform` (private) | Внутренняя платформа агентства 2.0 по README того репозитория: роли, проекты, контент-план, задачи, KPI, финансы, SQLite (`server/server.cjs`) и браузерное демо `dist/`. Учебный пример SONIDOM. Покрытие ТЗ — `docs/COVERAGE.md` там. |

В этом репозитории нет импортов, HTTP-вызовов, общих модулей и строк `smm-sfera-platform`. Заявка с сайта в платформу не пишется. Платформа письма посетителю сайта не отправляет (в её README система писем не шлёт, ссылку на вход передают вручную).

Имена людей на лендинге (`data/home.ts`: Радмила, Алина, Дмитрий, Анна, Александра) совпадают с ролями в демо-сценарии README платформы. Это совпадение текстов, не общий код и не общая база.

## Сценарии, которые уже есть в коде

### Посетитель читает главную (P1)

`app/page.tsx` — клиентская страница. Шапка, первый экран, «сигналы», архив миссий, арсенал из 7 услуг, шаги операции, блок «почему мы», команда, форма, подвал. Тексты миссий, услуг, команды и шагов — константы в `data/home.ts`. Цифры «10+», «400+», «20+», «92%» зашиты в разметку и данные, из API не считаются.

Плавная прокрутка Lenis включается, если нет `prefers-reduced-motion`, указатель точный и `isWeakDevice()` вернул false. `lib/weakDevice.ts` считает слабым устройство с `saveData`, сетью `2g`/`slow-2g`, `hardwareConcurrency <= 4` или `deviceMemory <= 2`.

Команда по умолчанию свёрнута, раскрытие через `document.startViewTransition`, если API есть. Карточка миссии открывается модалкой, закрытие по Escape и клику по подложке.

### Посетитель отправляет заявку (P1)

Поля: имя и телефон обязательны, компания, Telegram/VK и текст задачи необязательны. Чекбокс согласия обязателен, кнопка `disabled`, пока он пуст. Ссылки из чекбокса: `/policies#privacy` и `/policies#consent`.

`submitLead` делает `POST https://formsubmit.co/ajax/<to>`. `to` и `official` читаются из `data/lead-mail.json`. Сейчас `to` — `AnnaVasiliy1607@yandex.ru`, `official` — `smm.sfera@mail.ru`. В письме тема `СММ СФЕРА: заявка — <имя>`, `_captcha: false`, источник «сайт СММ СФЕРА», время в Europe/Moscow. Ответ FormSubmit со словом activation код считает успехом для посетителя. 429 и текст rate limit дают сообщение подождать 10–15 минут. Пустой `to` и сетевая ошибка — отказ, посетителю показывают `official` и телефон.

README пишет, что первое письмо FormSubmit нужно активировать во входящих. `public/config.example.js` описывает другой, неиспользуемый путь (mailto и `public/config.js`). Страницы его не импортируют.

### Cookie и Метрика (P1)

`components/CookieConsent.tsx` после монтирования показывает баннер, если в `localStorage` нет записи версии `COOKIE_CONSENT_VERSION` (сейчас 1) с выбором `accepted` или `necessary`. Ключ: `smmsfera_cookie_consent`. «Принять» и «Только необходимые» пишут выбор и шлют событие `smmsfera:cookie-consent`. «Настройки cookie» в подвале и на `/policies` стирает запись и открывает баннер снова.

`YandexMetrika` до выбора ничего не вставляет. После `accepted` грузит `https://mc.yandex.ru/metrika/tag.js?id=112857813` и вызывает `ym(..., 'init', { ssr, webvisor, clickmap, accurateTrackBounce, trackLinks })`. После `necessary` удаляет cookie с префиксом `_ym` и ключи `localStorage` с тем же префиксом. Если счётчик уже был загружен в этой вкладке, страница перезагружается.

На сервере баннер не рисуется: первый HTML и гидрация совпадают.

### Политики (P2)

`/policies` (`app/policies/page.tsx`) рендерит абзацы из `data/privacy.json` и `data/consent.json`. Вводный абзац страницы: редакция оператора 02.09.2026, ИП Соркина Радмила Вячеславовна, ИНН 450101448176, ОГРНИП 310370204700173, реестр операторов РКН № 37-25-014114, юридический адрес по карточке РКН — Ивановская обл., Ивановский р-н, д. Коляново. `robots`: noindex, follow. Canonical: `/policies/`.

`/privacy` (`app/privacy/page.tsx`) — короткая страница со ссылкой на `/policies/#privacy` и `location.replace` на этот адрес. Canonical тоже `/policies/`. В карте сайта этого URL нет.

### Черновик hero-концептов (P3)

`/heroes` — пять экранов-концептов, `robots` noindex, follow false, canonical сброшен в `null`, чтобы не наследовать canonical главной. В шапке главной ссылки на `/heroes` нет. В sitemap его нет.

### SEO главной (P2)

`app/layout.tsx`: `lang="ru"`, title и description про СММ в Иваново, canonical `/`, Open Graph и Twitter на `og.jpg`, JSON-LD `ProfessionalService` (телефон, почта, адрес Шереметевский пр-т, 1, координаты, Иваново и Ивановская область, sameAs VK и Telegram). `noscript` даёт телефон и ссылку на политики. Иконки из `public/`.

`public/sitemap.xml` содержит только `https://smmsfera.ru/`, `lastmod` 2026-09-30. `public/robots.txt` разрешает всё и указывает sitemap.

В `public/` лежат файлы подтверждения Google и Яндекса (`google829b9b0a51ad08a2.html`, `yandex_784b174701e6907b.html`).

## Маршруты

| Путь | Файл | Индексация в metadata |
|---|---|---|
| `/` | `app/page.tsx` | index по умолчанию, canonical `/` |
| `/policies` | `app/policies/page.tsx` | noindex, follow |
| `/privacy` | `app/privacy/page.tsx` | noindex, follow, canonical на `/policies/` |
| `/heroes` | `app/heroes/page.tsx` | noindex, nofollow |

Других страниц в `app/` нет.

## Данные и модули

- `data/home.ts` — миссии, сигналы, арсенал, команда (8 человек), шаги, логотипы клиентов `client-01`…`client-13`, иконки соцсетей для `components/ArsenalLogoRain.tsx`.
- `featuredAgents` и `extraAgents` экспортируются и нигде больше не импортируются.
- `lib/asset.ts` добавляет `NEXT_PUBLIC_BASE_PATH` к путям картинок. Часть ссылок в `/heroes` и форма написаны как корневые `href`, без `asset()`.
- `public/models/smm-sfera-logo.glb` в исходниках `.ts`/`.tsx`/`.css` не упоминается.
- Шрифты: `app/fonts/` и `public/fonts/` — Unbounded Variable, Argent CF Italic, Impact. Лицензию на веб docs/legal помечают как неподтверждённую.
- Оператор в подвале главной: ИП Соркина Радмила Вячеславовна, ИНН 450101448176, ОГРНИП 310370204700173.

## Сборка и публикация

`next.config.ts`: `output: 'export'`, `trailingSlash: true`, `images.unoptimized: true`, `basePath` и `assetPrefix` из `NEXT_PUBLIC_BASE_PATH` или пусто.

`.github/workflows/pages.yml`: push в `main` и ручной запуск. `npm ci`, `npm run build`, `actions/upload-pages-artifact` с `path: out`, затем `actions/deploy-pages`. Права: contents read, pages write, id-token write. Каталоги спек и графа workflow не публикует.

`package.json`: next 16.2.6, react 19.2.6, lenis, lucide-react, tailwind 4. Зависимостей бэкенда нет. Скриптов теста нет.

## Расхождения, которые уже лежат в репозитории

Их не «исправляли» в этой ветке. Список с файлами — в `tasks.md`.

- `docs/legal/COMPLIANCE_REPORT.md`, `CLIENT_DATA_REQUIRED.md`, `RKN_CHANGES.md`, `privacy-policy.md` (дата аудита 2026-09-05) пишут, что формы идут mailto на smm.sfera@mail.ru, cookie-баннера и Метрики на лендинге нет.
- `data/privacy.json` одновременно описывает cookie-баннер и Метрику (раздел 6) и строку про mailto на smm.sfera@mail.ru (раздел 5.4).
- Код формы — FormSubmit на адрес из `lead-mail.json`, не mailto. Код баннера и Метрики на сайте есть.
- `docs/legal/*` держат номер реестра РКН как UNKNOWN и ОГРНИП как ожидающий сверки. `app/policies/page.tsx` печатает номер 37-25-014114 и адрес в Коляново. Подвал и JSON-LD печатают офис на Шереметевском и тот же ОГРНИП. `CLIENT_DATA_REQUIRED.md` говорит, что адрес Коляново на сайте не показывают: на главной его нет, на `/policies` он есть.

## За пределами этого репозитория

Платформа, CRM, оплата, рекламные пиксели кроме Метрики после согласия, GetCourse, рассылка, авторизация. В коде сайта их нет. `docs/legal` прямо пишет, что рекламной рассылки и платёжного шлюза на лендинге нет; чекбокс согласия — про обработку данных для ответа и услуг, не про рассылку.

## Критерий «сайт на месте»

Сборка `npm run build` проходит. Главная, `/policies`, `/privacy`, `/heroes` попадают в `out/`. В `out/` нет `graphify-out`, `specs`, `.specify`. Поведение формы, баннера и Метрики этой веткой не менялось.
