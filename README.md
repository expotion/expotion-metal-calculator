![Калькулятор массы металлопроката от Expotion](https://raw.githubusercontent.com/expotion/expotion-metal-calculator/a49226d49e8f8b9adbeab80b61b96c7ed661d4d8/public/calculator-banner.png)

# Калькулятор массы металлопроката

[![npm](https://img.shields.io/npm/v/expotion-metal-calculator.svg)](https://www.npmjs.com/package/expotion-metal-calculator)

React-компонент и функция для расчёта теоретической массы металлопроката в килограммах. Выберите профиль и материал, введите размеры по чертежу. Масса пересчитывается при вводе. Чертежи, стили и справочник плотностей входят в пакет.

## Установка

В проекте с React и React DOM версии 18 или 19 выполните:

```bash
npm install expotion-metal-calculator
```

```tsx
import { MetalCalculator } from "expotion-metal-calculator";

export default function Page() {
  return <MetalCalculator />;
}
```

Виджет работает в React-приложениях, в том числе в Next.js. Форма появляется в браузере после гидрации. Стили формы изолированы в Shadow DOM.

![Двутавровая балка в калькуляторе](https://raw.githubusercontent.com/expotion/expotion-metal-calculator/a49226d49e8f8b9adbeab80b61b96c7ed661d4d8/public/show.jpg)

## Расчёт без интерфейса

Квадратный стальной пруток со стороной 20 мм и длиной 6 м при плотности 7800 кг/м³ весит 18,72 кг.

```ts
import { calculateWeight } from "expotion-metal-calculator";

const result = calculateWeight({
  shapeId: 2,
  metalId: 1,
  alloyId: null,
  width: 20,
  length: 6,
});
// { weight: "18.72", errors: [] }
```

`weight` — строка с массой в килограммах, округлённой до сотых. Проверяйте массив `errors`: при ошибке функция возвращает `"0.00"` и сообщения на русском языке. Маленькая положительная масса тоже может округлиться до нуля.

### Размеры профиля

Поперечные размеры задаются в **миллиметрах**, длина проката `length` — в **метрах**. У листа оба размера задаются в миллиметрах, а `quantity` означает число одинаковых листов.

| ID | Профиль | Параметры |
| --- | --- | --- |
| 1 | Двутавровая балка | `width`, `height`, `s` — толщина полки, `s2` — толщина стенки, `length` |
| 2 | Квадрат | `width` — сторона, `length` |
| 3 | Круг | `diameter`, `length` |
| 4 | Лист | `width`, `height`, `s`, `quantity` |
| 5 | Полоса | `width`, `s`, `length` |
| 6 | Круглая труба | `diameter` — наружный диаметр, `s`, `length` |
| 7 | Профильная труба | `width`, `height` — наружные размеры, `s`, `length` |
| 8 | Уголок | `width`, `height`, `s`, `length` |
| 9 | Швеллер | `width`, `height`, `s`, `length` |
| 10 | Шестигранник | `diameter` — размер под ключ между параллельными гранями, `length` |

Расчёт использует идеализированное сечение и справочную плотность. Радиусы скругления, допуски прокатки и отклонения плотности конкретной партии влияют на фактическую массу.

В пакете доступны массивы `metalShapes`, `metals` и `metalAlloys`. У каждой марки сплава есть `metalId` и плотность в кг/м³. Передайте `alloyId: null`, чтобы использовать плотность выбранного металла. Для TypeScript экспортируются `ShapeId`, `CalculatorInput` и `CalculatorResult`. Начальные значения формы доступны в `defaultInput`.

## Локальный запуск

```bash
npm ci
npm run dev
```

Демо откроется по адресу, который выведет Next.js. Для проверки перед выпуском выполните:

```bash
npm run lint
npm test
npm run build:demo
npm pack --dry-run
```

## Авторы и лицензия

MIT. Оригинальный Django-пакет — Ringil (2022). React-версия — [Expotion](https://expotion.tech) и [zaitsv.dev](https://zaitsv.dev) (2025).
