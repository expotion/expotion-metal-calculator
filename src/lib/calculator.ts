import { metalAlloys, metals } from "./data.ts";

export type ShapeId = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

/** Cross-section dimensions are in millimetres, length in metres, and weight in kilograms. */
export type CalculatorInput = {
  shapeId: ShapeId;
  metalId: number;
  alloyId: number | null;
  width?: number;
  height?: number;
  s?: number;
  s2?: number;
  /** Outer diameter for round sections, or width across flats for hexagonal bars. */
  diameter?: number;
  quantity?: number;
  length?: number;
};

export type CalculatorResult = {
  weight: string;
  errors: string[];
};

export type MeasurementField = "width" | "height" | "s" | "s2" | "diameter" | "quantity" | "length";

const fieldLabels: Record<MeasurementField, string> = {
  width: "Ширина",
  height: "Высота",
  s: "Толщина стенки",
  s2: "Толщина стенки s2",
  diameter: "Диаметр",
  quantity: "Количество листов",
  length: "Длина",
};

export const requiredByShape: Record<ShapeId, MeasurementField[]> = {
  1: ["width", "height", "s", "s2", "length"], // Балка
  2: ["width", "length"], // Квадрат
  3: ["diameter", "length"], // Круг
  4: ["width", "height", "s", "quantity"], // Лист
  5: ["width", "s", "length"], // Полоса
  6: ["diameter", "s", "length"], // Труба
  7: ["width", "height", "s", "length"], // Труба профильная
  8: ["width", "height", "s", "length"], // Уголок
  9: ["width", "height", "s", "length"], // Швеллер
  10: ["diameter", "length"], // Шестигранник
};

const MM_PER_METRE = 1_000;
const MM2_PER_M2 = MM_PER_METRE ** 2;
// At 10²¹ JavaScript switches to exponential notation even when using toFixed.
const FIXED_POINT_LIMIT = 1e21;

function invalid(...errors: string[]): CalculatorResult {
  return { weight: "0.00", errors };
}

export function calculateWeight(input: CalculatorInput): CalculatorResult {
  const { shapeId, metalId, alloyId } = input;
  if (
    !Object.prototype.hasOwnProperty.call(requiredByShape, shapeId) ||
    !Number.isInteger(shapeId)
  ) {
    return invalid("Неизвестная форма проката");
  }

  const errors: string[] = [];
  for (const field of requiredByShape[shapeId]) {
    const value = input[field];
    if (typeof value !== "number" || !Number.isFinite(value) || value <= 0) {
      errors.push(`Поле «${fieldLabels[field]}» должно содержать положительное конечное число`);
    } else if (field === "quantity" && !Number.isSafeInteger(value)) {
      errors.push("Количество листов должно быть целым числом в допустимом диапазоне");
    }
  }
  if (errors.length) return invalid(...errors);

  const metal = metals.find((item) => item.id === metalId);
  if (!metal) return invalid("Неизвестный металл");

  let density = metal.density;
  if (alloyId != null && alloyId !== 0) {
    const alloy = metalAlloys.find((item) => item.id === alloyId && item.metalId === metalId);
    if (!alloy) return invalid("Сплав не найден для выбранного металла");
    density = alloy.density;
  }

  const { width = 0, height = 0, s = 0, s2 = 0, diameter = 0, quantity = 0 } = input;
  let lengthMetres = input.length ?? 0;
  let areaMm2: number;
  switch (shapeId) {
    case 1: // Две полки и стенка двутавра между ними.
      if (width < s2) errors.push("Ширина балки должна быть не меньше толщины стенки s2");
      if (height < 2 * s) errors.push("Высота балки должна быть не меньше двух толщин полки");
      areaMm2 = 2 * width * s + (height - 2 * s) * s2;
      break;
    case 2:
      areaMm2 = width ** 2;
      break;
    case 3:
      areaMm2 = Math.PI * (diameter / 2) ** 2;
      break;
    case 4: // Стопка листов: площадь одного листа × суммарная толщина.
      areaMm2 = width * height;
      lengthMetres = (s / MM_PER_METRE) * quantity;
      break;
    case 5:
      areaMm2 = width * s;
      break;
    case 6:
      if (diameter < 2 * s)
        return invalid("Диаметр трубы должен быть не меньше двух толщин стенки");
      areaMm2 = Math.PI * s * (diameter - s);
      break;
    case 7:
      if (Math.min(width, height) < 2 * s) {
        return invalid("Обе стороны профильной трубы должны быть не меньше двух толщин стенки");
      }
      areaMm2 = 2 * s * (width + (height - 2 * s));
      break;
    case 8:
      if (Math.min(width, height) < s)
        return invalid("Обе стороны уголка должны быть не меньше его толщины");
      areaMm2 = s * (width + (height - s));
      break;
    case 9: // Горизонтальное основание и две боковые стенки на чертеже.
      if (width < 2 * s || height < s) {
        return invalid(
          "Ширина швеллера должна быть не меньше двух толщин стенки, высота — не меньше одной",
        );
      }
      areaMm2 = s * (width + 2 * (height - s));
      break;
    case 10:
      areaMm2 = (Math.sqrt(3) / 2) * diameter ** 2;
      break;
  }
  if (errors.length) return invalid(...errors);

  const kilograms = (areaMm2 / MM2_PER_M2) * lengthMetres * density;
  if (!Number.isFinite(kilograms) || kilograms >= FIXED_POINT_LIMIT) {
    return invalid("Масса выходит за пределы числового диапазона");
  }
  const rounded =
    kilograms < Number.MAX_SAFE_INTEGER / 100 ? Math.round(kilograms * 100) / 100 : kilograms;
  return { weight: rounded.toFixed(2), errors: [] };
}

export const defaultInput: CalculatorInput = {
  shapeId: 1,
  metalId: 1,
  alloyId: null,
  width: 0,
  height: 0,
  s: 0,
  s2: 0,
  diameter: 0,
  quantity: 0,
  length: 0,
};
