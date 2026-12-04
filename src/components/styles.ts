// The stylesheet travels with the component so consumers do not need a CSS loader.
export const shadowStyles: string = `
.calculator {
  all: initial;
  --border: #363641;
  --surface: #0f0f18;
  --muted: #b0b0c1;
  --accent: #8ae0ff;
  display: block;
  container-type: inline-size;
  width: 100%;
  max-width: 1200px;
  color: #e9e9f0;
  color-scheme: dark;
  font:
    16px/1.4 "IBM Plex Sans",
    Inter,
    "Segoe UI",
    system-ui,
    sans-serif;
  text-align: left;
}

*,
*::before,
*::after {
  box-sizing: border-box;
}
button,
input,
select {
  font: inherit;
  color: inherit;
}
button,
select {
  cursor: pointer;
}
button,
input,
select,
output {
  border: 1px solid var(--border);
  border-radius: 0;
}
:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.card {
  min-width: 0;
  padding: 28px;
  background: #18181b;
  border: 1px solid var(--border);
  box-shadow: 0 20px 60px rgb(0 0 0 / 45%);
}

.shapes,
.materials,
.fields {
  display: grid;
  gap: 12px;
}
.shapes {
  grid-template-columns: repeat(auto-fit, minmax(min(120px, 100%), 1fr));
  gap: 8px;
  margin-bottom: 12px;
}
.shapes button {
  min-height: 52px;
  padding: 10px 12px;
  background: #000;
  font-size: 14px;
}
.shapes button[aria-pressed="true"] {
  border-color: #f0f0f5;
  font-weight: 600;
}
button:hover,
a:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.body {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 1.4fr);
  gap: 20px;
}
.drawing-panel,
.drawing {
  display: grid;
  place-items: center;
  padding: 16px;
  border: 1px solid var(--border);
}
.drawing-panel,
label {
  background: rgb(255 255 255 / 2%);
}
.drawing {
  width: 100%;
  background: #000;
  border-style: dashed;
}
.drawing svg {
  display: block;
  width: 100%;
  height: auto;
  max-height: 520px;
}

form {
  display: flex;
  min-width: 0;
  flex-direction: column;
  gap: 14px;
}
.materials {
  grid-template-columns: repeat(auto-fit, minmax(min(220px, 100%), 1fr));
}
.fields {
  grid-template-columns: repeat(auto-fit, minmax(min(140px, 100%), 1fr));
}
label,
.weight {
  display: flex;
  min-width: 0;
  flex-direction: column;
  gap: 6px;
}
label,
.weight span {
  color: var(--muted);
  font-size: 13px;
}
label {
  padding: 10px 12px;
  border: 1px solid var(--border);
}
.fields label {
  padding: 8px 10px;
}
input,
select {
  width: 100%;
  min-width: 0;
  padding: 10px 12px;
  background: var(--surface);
  color: #e9e9f0;
  font-size: 16px;
}

.result,
.actions,
footer,
footer a {
  display: flex;
  flex-wrap: wrap;
}
.result {
  align-items: flex-end;
  gap: 12px;
}
.weight {
  flex: 1 1 130px;
}
output {
  min-height: 56px;
  padding: 8px 16px;
  overflow-wrap: anywhere;
  background: var(--surface);
  font-size: 28px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}
.actions {
  gap: 10px;
}
.actions button {
  padding: 12px 20px;
  min-height: 56px;
  font-size: 15px;
  font-weight: 600;
}
button[type="submit"] {
  background: #f0f0f5;
  border-color: #f0f0f5;
  color: #0c0c10;
}
button[type="submit"]:hover {
  background: var(--accent);
  border-color: var(--accent);
}
button[type="reset"] {
  background: transparent;
}

.errors {
  padding: 14px 16px;
  border: 1px solid #995757;
  color: #ff9999;
  font-size: 14px;
}
.errors p {
  margin: 0;
}
.errors ul {
  margin: 6px 0 0;
  padding-inline-start: 20px;
}

footer {
  margin-top: 16px;
  justify-content: center;
  gap: 8px;
  align-items: center;
  color: var(--muted);
  font-size: 12px;
}
footer a {
  align-items: center;
  gap: 6px;
  color: #d3d3de;
}
footer svg {
  display: inline-block;
  height: 14px;
  width: auto;
}
@container (max-width: 960px) {
  .card {
    padding: 20px;
  }
  .body {
    grid-template-columns: minmax(0, 1fr);
  }
  .drawing svg {
    max-height: 280px;
  }
}
@container (max-width: 420px) {
  .card {
    padding: 12px;
  }
  .drawing svg {
    max-height: 190px;
  }
}
`;
