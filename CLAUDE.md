@AGENTS.md

# NOIRE — Atelier de Parfum (демо)

**Концепция:** 4-й демо-кейс, dark luxury. Нишевая парфюмерия. Контраст ко всем: MAAI (zen), КУНСТ (playful), SPEKTR (bold-яркий). «Мы умеем в тёмный люкс, элегантную типографику, сдержанную анимацию».
**Статус:** build clean (0 errors), ждёт деплой
**Порт:** 3004
**Stack:** Next.js 16 + React 19 + Tailwind 4 + GSAP 3.15 + ScrollTrigger + Lenis
**Deploy:** локально (GitHub remote ещё не создан)

## Визуал

### Палитра (золото на чёрном)
- `--color-bg: #0C0B09` (почти чёрный)
- `--color-text: #E8E2D6` (тёплый крем)
- `--color-gold: #B8956A` (основной акцент)
- `--color-muted: #6B635A`
- `--color-dark: #161412` (секция Atelier)
- `--color-cream: #F5F0E8`

**Почему:** тёплый чёрный (не синеватый) + приглушённое золото (не яркое) — эстетика бутикового флакона. Parfum не кричит.

### Типографика
- Display: **Cormorant** (300-600, italic) — высокий контраст, courtly
- Body: **Outfit** (300-500)
- Mono: **DM Mono** (300-400)

**Почему Cormorant:** italic версии — ключ проекта. Для «La Maison», «L'essence», ощущения письма от парфюмера. Outfit нейтрален и читается в 300-вес (хрупкость).

### Ритм
- Асимметрия: 1.3fr | линия | 0.7fr в hero
- Большие пустоты, гигантские римские цифры на параллаксе в Collection
- Медленные entrance'ы

## Анимации

### Общий принцип
Сдержанность, skew-driven reveal. Ничего не прыгает. Linez рисуются stroke-draw (SVG dasharray), не плоские div'ы.

### Особенности
- **Loader:** gold line + char-by-char NOIRE + subtitle → curtain split. Fallback timeout **5s** (для preview/reduced-motion, где GSAP timeline может не завершиться)
- **Cursor:** dot + ring, `mix-blend-difference`, hover scale. NO reduced-motion guard (M2)
- **SmoothScroll:** Lenis duration 2.2, wheelMultiplier 0.6 (медленно, чтобы чувствовался «вес»)
- **ProgressBar:** 2px gold, scaleX по ScrollTrigger scrub
- **Grain:** `.grain::before` в CSS (SVG feTurbulence, 3%)

## Структура (single page, 7 секций)

1. **Hero** — split 1.3fr | gold line | 0.7fr. Слева: NOIRE char-by-char с skew, французский саб. Справа: SVG-флакон (stroke draw), описание, стата V/III/19. Фоновая N с параллаксом.
2. **Maison** — асимметричный label, skewed reveal по строкам, 3-col (текст | divider | facts)
3. **Marquee** — две встречные строки нот (normal/italic), gold dots-разделители
4. **Collection** — 5 full-height (90vh) панелей. Чередующиеся стороны. Гигантские римские цифры на параллаксе. Ноты в пирамиде (top 60% → heart 80% → base 100%)
5. **Process** — ScrollTrigger-driven индикатор слева (номер + точки + progress), 4 шага Source/Extract/Compose/Rest
6. **Atelier** — dark bg, цитата word-by-word (wound/beauty золотом), SVG-капля на параллаксе
7. **Footer** — CTA 70vh, фоновый «NOIRE», 3-col grid

### 5 ароматов
Vesper (I), Encre (II), Cendre (III), Brume (IV), Terre (V). Данные в `src/lib/fragrances.ts` (notes top/heart/base, year, concentration, volume).

## Технические детали

### Ловушки проекта
- **`position: sticky` НЕ работает из-за `overflow-x` на body** (Lenis). Решение: ScrollTrigger-driven y translation (использовано в Process indicator).
- **Loader fallback 5s обязателен** — GSAP timeline может не завершиться в preview/strict mode.
- **Preview screenshot таймаутит** — скорее всего из-за rAF loops (GSAP ticker + Lenis). Верификация через `preview_snapshot` / `preview_eval`, не screenshot.

## Текущее состояние

**Что готово:** 7 секций + 7 глобальных компонентов + 404 («This essence does not exist»). Build 0 errors.

**Что на очереди:**
- GitHub remote + Vercel деплой

## Вкусовые решения (журнал)

> **2026-04 — редизайн: asymmetry, drama, scroll narrative**
> Первая версия была симметричной — читалось как luxury каталог без души. Переделали: 1.3/0.7 split, гигантские римские цифры с параллаксом в Collection, skew-driven reveals. Стало похоже на журнал об ароматах, а не каталог.

> **2026-04 — Process indicator scrolls with content (fix)**
> Индикатор слева в Process должен был быть sticky, но sticky ломается на body с overflow-x (Lenis). Переписали на ScrollTrigger-driven y translation — двигается вместе с контентом через GSAP, а не CSS sticky.

> **2026-04 — Cormorant italic, не только regular**
> Изначально использовали только regular вес. Italic (особенно для французских слов La Maison, L'essence) добавил драматургии. Теперь italic — ключевой приём, не второстепенный.
