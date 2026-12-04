"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { calculateWeight, defaultInput, requiredByShape, } from "../lib/calculator.js";
import { metalAlloys, metals, metalShapes } from "../lib/data.js";
import { BeamIcon, FlatBarIcon, HexBarIcon, LogoExp, LogoZai, MetalAngleIcon, MetalChannelIcon, ProfileTubeIcon, RoundBarIcon, RoundTubeIcon, SheetIcon, SquareBarIcon, } from "./icons/index.js";
import { IsolatedRoot } from "./IsolatedRoot.js";
import { shadowStyles } from "./styles.js";
const diagrams = {
    1: _jsx(BeamIcon, {}),
    2: _jsx(SquareBarIcon, {}),
    3: _jsx(RoundBarIcon, {}),
    4: _jsx(SheetIcon, {}),
    5: _jsx(FlatBarIcon, {}),
    6: _jsx(RoundTubeIcon, {}),
    7: _jsx(ProfileTubeIcon, {}),
    8: _jsx(MetalAngleIcon, {}),
    9: _jsx(MetalChannelIcon, {}),
    10: _jsx(HexBarIcon, {}),
};
const labels = {
    width: "a (ширина), мм",
    height: "b (высота), мм",
    s: "s (толщина), мм",
    s2: "s2 (толщина стенки), мм",
    diameter: "d (диаметр), мм",
    quantity: "Количество листов, шт.",
    length: "L (длина), м",
};
function fieldLabel(shapeId, field) {
    if (shapeId === 10 && field === "diameter")
        return "d (размер под ключ), мм";
    if (shapeId === 1 && field === "s")
        return "s (толщина полки), мм";
    return labels[field];
}
function parseMeasurement(text) {
    const decimal = text.trim().replace(",", ".");
    return /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(decimal) ? Number(decimal) : NaN;
}
function invalidMeasurement(value, field) {
    return (typeof value !== "number" ||
        !Number.isFinite(value) ||
        value <= 0 ||
        (field === "quantity" && !Number.isSafeInteger(value)));
}
export function MetalCalculator() {
    var _a, _b;
    const [shapeId, setShapeId] = useState(defaultInput.shapeId);
    const [metalId, setMetalId] = useState(defaultInput.metalId);
    const [alloyId, setAlloyId] = useState(defaultInput.alloyId);
    const [values, setValues] = useState({});
    const [submitted, setSubmitted] = useState(false);
    const fields = requiredByShape[shapeId];
    const measurements = {};
    for (const field of fields)
        measurements[field] = parseMeasurement((_a = values[field]) !== null && _a !== void 0 ? _a : "");
    const result = calculateWeight({ shapeId, metalId, alloyId, ...measurements });
    const complete = fields.every((field) => { var _a; return (_a = values[field]) === null || _a === void 0 ? void 0 : _a.trim(); });
    const errors = submitted || complete ? result.errors : [];
    function handleSubmit(event) {
        event.preventDefault();
        setSubmitted(true);
        const invalidField = fields.find((field) => invalidMeasurement(measurements[field], field));
        if (invalidField) {
            const control = event.currentTarget.elements.namedItem(invalidField);
            if (control instanceof HTMLInputElement)
                control.focus();
        }
    }
    function reset(event) {
        event.preventDefault();
        setShapeId(defaultInput.shapeId);
        setMetalId(defaultInput.metalId);
        setAlloyId(defaultInput.alloyId);
        setValues({});
        setSubmitted(false);
    }
    return (_jsx(IsolatedRoot, { styles: shadowStyles, children: _jsx("div", { className: "calculator", lang: "ru", dir: "ltr", children: _jsxs("div", { className: "card", children: [_jsx("div", { className: "shapes", role: "group", "aria-label": "\u0424\u043E\u0440\u043C\u0430 \u043F\u0440\u043E\u043A\u0430\u0442\u0430", children: metalShapes.map((shape) => (_jsx("button", { type: "button", "aria-pressed": shape.id === shapeId, onClick: () => {
                                setShapeId(shape.id);
                                setSubmitted(false);
                            }, children: shape.name }, shape.id))) }), _jsxs("div", { className: "body", children: [_jsx("div", { className: "drawing-panel", children: _jsx("div", { className: "drawing", role: "img", "aria-label": `Сечение профиля: ${(_b = metalShapes.find((shape) => shape.id === shapeId)) === null || _b === void 0 ? void 0 : _b.name}`, children: diagrams[shapeId] }) }), _jsxs("form", { noValidate: true, onSubmit: handleSubmit, onReset: reset, children: [_jsxs("div", { className: "materials", children: [_jsxs("label", { htmlFor: "emc-metalId", children: ["\u041C\u0435\u0442\u0430\u043B\u043B", _jsx("select", { id: "emc-metalId", value: metalId, onChange: (event) => {
                                                            setMetalId(Number(event.target.value));
                                                            setAlloyId(null);
                                                        }, children: metals.map((metal) => (_jsxs("option", { value: metal.id, children: [metal.name, " (", metal.density, " \u043A\u0433/\u043C\u00B3)"] }, metal.id))) })] }), _jsxs("label", { htmlFor: "emc-alloyId", children: ["\u0421\u043F\u043B\u0430\u0432", _jsxs("select", { id: "emc-alloyId", value: alloyId !== null && alloyId !== void 0 ? alloyId : 0, onChange: (event) => setAlloyId(Number(event.target.value) || null), children: [_jsx("option", { value: "0", children: "\u0411\u0435\u0437 \u0441\u043F\u043B\u0430\u0432\u0430" }), metalAlloys
                                                                .filter((alloy) => alloy.metalId === metalId)
                                                                .map((alloy) => (_jsxs("option", { value: alloy.id, children: [alloy.name, " (", alloy.density, " \u043A\u0433/\u043C\u00B3)"] }, alloy.id)))] })] })] }), _jsx("div", { className: "fields", children: fields.map((field) => {
                                            var _a;
                                            return (_jsxs("label", { htmlFor: `emc-${field}`, children: [fieldLabel(shapeId, field), _jsx("input", { id: `emc-${field}`, name: field, type: "text", inputMode: field === "quantity" ? "numeric" : "decimal", autoComplete: "off", required: true, "aria-invalid": Boolean(errors.length && invalidMeasurement(measurements[field], field)), "aria-describedby": errors.length ? "emc-errors" : undefined, placeholder: "0", value: (_a = values[field]) !== null && _a !== void 0 ? _a : "", onChange: (event) => {
                                                            const value = event.target.value;
                                                            setValues((previous) => ({ ...previous, [field]: value }));
                                                        } })] }, field));
                                        }) }), _jsxs("div", { className: "result", children: [_jsxs("div", { className: "weight", children: [_jsx("span", { id: "emc-weight-label", children: "\u041C\u0430\u0441\u0441\u0430, \u043A\u0433" }), _jsx("output", { "aria-labelledby": "emc-weight-label", "aria-live": "polite", children: errors.length ? "—" : result.weight })] }), _jsxs("div", { className: "actions", children: [_jsx("button", { type: "submit", children: "\u0420\u0430\u0441\u0441\u0447\u0438\u0442\u0430\u0442\u044C" }), _jsx("button", { type: "reset", children: "\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C" })] })] }), errors.length > 0 && (_jsxs("div", { id: "emc-errors", className: "errors", role: "alert", children: [_jsx("p", { children: "\u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0432\u0432\u0435\u0434\u0451\u043D\u043D\u044B\u0435 \u0434\u0430\u043D\u043D\u044B\u0435" }), _jsx("ul", { children: errors.map((error) => (_jsx("li", { children: error }, error))) })] }))] })] }), _jsxs("footer", { children: [_jsx("span", { children: "expotion_metal_calc \u2014 \u0440\u0430\u0437\u0440\u0430\u0431\u043E\u0442\u0430\u043D\u043E" }), _jsxs("a", { href: "https://expotion.tech", target: "_blank", rel: "noreferrer", children: [_jsx(LogoExp, {}), " expotion.tech"] }), _jsx("span", { children: "\u00D7" }), _jsxs("a", { href: "https://zaitsv.dev", target: "_blank", rel: "noreferrer", children: [_jsx(LogoZai, {}), " zaitsv.dev"] }), _jsx("span", { children: "\u00D7 Ringil" })] })] }) }) }));
}
