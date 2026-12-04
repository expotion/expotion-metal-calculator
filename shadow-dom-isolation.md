# Изоляция встроенного виджета

`MetalCalculator` создаёт собственный открытый Shadow DOM через `IsolatedRoot`. Селекторы страницы не обращаются к полям формы внутри него. Стили виджета действуют только внутри его дерева. Наследуемые свойства и CSS-переменные могут передаваться от родителя через хост.

`IsolatedRoot` также экспортируется отдельно. Передайте строку CSS в `styles`, значения переменных без префикса в `cssVars` и содержимое для серверного рендера в `fallback`. Обёртка добавляет к именам переменных префикс `--emc-`.

```tsx
import { IsolatedRoot } from "expotion-metal-calculator";

export function Price() {
  return (
    <IsolatedRoot
      cssVars={{ accent: "#22c55e" }}
      styles={".price { color: var(--emc-accent); }"}
      fallback={<span>120 ₽</span>}
    >
      <span className="price">120 ₽</span>
    </IsolatedRoot>
  );
}
```

На сервере и при первом рендере React показывает `fallback`. После монтирования обёртка подключает shadow root и выводит в нём дочерние элементы через React-портал.

[Shadow DOM в MDN](https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_shadow_DOM) · [createPortal в React](https://react.dev/reference/react-dom/createPortal)
