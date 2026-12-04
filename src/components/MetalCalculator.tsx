"use client";

import { useState, type ReactElement, type FormEvent } from "react";
import {
  calculateWeight,
  defaultInput,
  requiredByShape,
  type MeasurementField,
  type ShapeId,
} from "../lib/calculator.ts";
import { metalAlloys, metals, metalShapes } from "../lib/data.ts";
import {
  BeamIcon,
  FlatBarIcon,
  HexBarIcon,
  LogoExp,
  LogoZai,
  MetalAngleIcon,
  MetalChannelIcon,
  ProfileTubeIcon,
  RoundBarIcon,
  RoundTubeIcon,
  SheetIcon,
  SquareBarIcon,
} from "./icons/index.ts";
import { IsolatedRoot } from "./IsolatedRoot.tsx";
import { shadowStyles } from "./styles.ts";

const diagrams: Record<ShapeId, ReactElement> = {
  1: <BeamIcon />,
  2: <SquareBarIcon />,
  3: <RoundBarIcon />,
  4: <SheetIcon />,
  5: <FlatBarIcon />,
  6: <RoundTubeIcon />,
  7: <ProfileTubeIcon />,
  8: <MetalAngleIcon />,
  9: <MetalChannelIcon />,
  10: <HexBarIcon />,
};

const labels: Record<MeasurementField, string> = {
  width: "a (ширина), мм",
  height: "b (высота), мм",
  s: "s (толщина), мм",
  s2: "s2 (толщина стенки), мм",
  diameter: "d (диаметр), мм",
  quantity: "Количество листов, шт.",
  length: "L (длина), м",
};

function fieldLabel(shapeId: ShapeId, field: MeasurementField) {
  if (shapeId === 10 && field === "diameter") return "d (размер под ключ), мм";
  if (shapeId === 1 && field === "s") return "s (толщина полки), мм";
  return labels[field];
}

function parseMeasurement(text: string) {
  const decimal = text.trim().replace(",", ".");
  return /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(decimal) ? Number(decimal) : NaN;
}

function invalidMeasurement(value: number | undefined, field: MeasurementField) {
  return (
    typeof value !== "number" ||
    !Number.isFinite(value) ||
    value <= 0 ||
    (field === "quantity" && !Number.isSafeInteger(value))
  );
}

export function MetalCalculator() {
  const [shapeId, setShapeId] = useState(defaultInput.shapeId);
  const [metalId, setMetalId] = useState(defaultInput.metalId);
  const [alloyId, setAlloyId] = useState(defaultInput.alloyId);
  const [values, setValues] = useState<Partial<Record<MeasurementField, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const fields = requiredByShape[shapeId];
  const measurements: Partial<Record<MeasurementField, number>> = {};
  for (const field of fields) measurements[field] = parseMeasurement(values[field] ?? "");
  const result = calculateWeight({ shapeId, metalId, alloyId, ...measurements });
  const complete = fields.every((field) => values[field]?.trim());
  const errors = submitted || complete ? result.errors : [];

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    const invalidField = fields.find((field) => invalidMeasurement(measurements[field], field));
    if (invalidField) {
      const control = event.currentTarget.elements.namedItem(invalidField);
      if (control instanceof HTMLInputElement) control.focus();
    }
  }

  function reset(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setShapeId(defaultInput.shapeId);
    setMetalId(defaultInput.metalId);
    setAlloyId(defaultInput.alloyId);
    setValues({});
    setSubmitted(false);
  }

  return (
    <IsolatedRoot styles={shadowStyles}>
      <div className="calculator" lang="ru" dir="ltr">
        <div className="card">
          <div className="shapes" role="group" aria-label="Форма проката">
            {metalShapes.map((shape) => (
              <button
                key={shape.id}
                type="button"
                aria-pressed={shape.id === shapeId}
                onClick={() => {
                  setShapeId(shape.id as ShapeId);
                  setSubmitted(false);
                }}
              >
                {shape.name}
              </button>
            ))}
          </div>
          <div className="body">
            <div className="drawing-panel">
              <div
                className="drawing"
                role="img"
                aria-label={`Сечение профиля: ${metalShapes.find((shape) => shape.id === shapeId)?.name}`}
              >
                {diagrams[shapeId]}
              </div>
            </div>

            <form noValidate onSubmit={handleSubmit} onReset={reset}>
              <div className="materials">
                <label htmlFor="emc-metalId">
                  Металл
                  <select
                    id="emc-metalId"
                    value={metalId}
                    onChange={(event) => {
                      setMetalId(Number(event.target.value));
                      setAlloyId(null);
                    }}
                  >
                    {metals.map((metal) => (
                      <option key={metal.id} value={metal.id}>
                        {metal.name} ({metal.density} кг/м³)
                      </option>
                    ))}
                  </select>
                </label>

                <label htmlFor="emc-alloyId">
                  Сплав
                  <select
                    id="emc-alloyId"
                    value={alloyId ?? 0}
                    onChange={(event) => setAlloyId(Number(event.target.value) || null)}
                  >
                    <option value="0">Без сплава</option>
                    {metalAlloys
                      .filter((alloy) => alloy.metalId === metalId)
                      .map((alloy) => (
                        <option key={alloy.id} value={alloy.id}>
                          {alloy.name} ({alloy.density} кг/м³)
                        </option>
                      ))}
                  </select>
                </label>
              </div>

              <div className="fields">
                {fields.map((field) => (
                  <label key={field} htmlFor={`emc-${field}`}>
                    {fieldLabel(shapeId, field)}
                    <input
                      id={`emc-${field}`}
                      name={field}
                      type="text"
                      inputMode={field === "quantity" ? "numeric" : "decimal"}
                      autoComplete="off"
                      required
                      aria-invalid={Boolean(
                        errors.length && invalidMeasurement(measurements[field], field),
                      )}
                      aria-describedby={errors.length ? "emc-errors" : undefined}
                      placeholder="0"
                      value={values[field] ?? ""}
                      onChange={(event) => {
                        const value = event.target.value;
                        setValues((previous) => ({ ...previous, [field]: value }));
                      }}
                    />
                  </label>
                ))}
              </div>

              <div className="result">
                <div className="weight">
                  <span id="emc-weight-label">Масса, кг</span>
                  <output aria-labelledby="emc-weight-label" aria-live="polite">
                    {errors.length ? "—" : result.weight}
                  </output>
                </div>
                <div className="actions">
                  <button type="submit">Рассчитать</button>
                  <button type="reset">Сбросить</button>
                </div>
              </div>

              {errors.length > 0 && (
                <div id="emc-errors" className="errors" role="alert">
                  <p>Проверьте введённые данные</p>
                  <ul>
                    {errors.map((error) => (
                      <li key={error}>{error}</li>
                    ))}
                  </ul>
                </div>
              )}
            </form>
          </div>

          <footer>
            <span>expotion_metal_calc — разработано</span>
            <a href="https://expotion.tech" target="_blank" rel="noreferrer">
              <LogoExp /> expotion.tech
            </a>
            <span>×</span>
            <a href="https://zaitsv.dev" target="_blank" rel="noreferrer">
              <LogoZai /> zaitsv.dev
            </a>
            <span>× Ringil</span>
          </footer>
        </div>
      </div>
    </IsolatedRoot>
  );
}
