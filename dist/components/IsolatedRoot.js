"use client";
import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { useCallback, useState } from "react";
import { createPortal } from "react-dom";
export function IsolatedRoot({ children, styles, cssVars, fallback }) {
    const [root, setRoot] = useState(null);
    const attach = useCallback((host) => {
        var _a;
        if (host)
            setRoot((_a = host.shadowRoot) !== null && _a !== void 0 ? _a : host.attachShadow({ mode: "open" }));
    }, []);
    const variables = Object.fromEntries(Object.entries(cssVars !== null && cssVars !== void 0 ? cssVars : {}).map(([key, value]) => [`--emc-${key}`, value]));
    return (_jsx("div", { ref: attach, style: { display: "contents", ...variables }, children: root
            ? createPortal(_jsxs(_Fragment, { children: [styles && _jsx("style", { children: styles }), children] }), root)
            : fallback }));
}
