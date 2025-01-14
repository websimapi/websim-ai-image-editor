import { jsxDEV } from "react/jsx-dev-runtime";
import React, { useState, useEffect } from "react";
const TextControls = ({ controls, onCommit, onCancel }) => {
  const handleTextChange = (e) => {
    controls.text = e.target.value;
    updatePreview();
  };
  const updatePreview = () => {
    const preview = document.querySelector(".text-preview");
    if (!preview) return;
    preview.style.fontFamily = controls.fontFamily;
    preview.style.fontSize = `${controls.fontSize}px`;
    preview.style.color = controls.color;
    preview.textContent = controls.text || "Enter text...";
  };
  return /* @__PURE__ */ jsxDEV("div", { id: "textControls", className: "text-controls", style: { display: "none" }, children: [
    /* @__PURE__ */ jsxDEV(
      "input",
      {
        type: "text",
        id: "textInput",
        placeholder: "Enter text...",
        onChange: handleTextChange
      },
      void 0,
      false,
      {
        fileName: "<stdin>",
        lineNumber: 21,
        columnNumber: 7
      }
    ),
    /* @__PURE__ */ jsxDEV("div", { className: "text-options", children: [
      /* @__PURE__ */ jsxDEV(
        "select",
        {
          id: "fontFamily",
          onChange: (e) => {
            controls.fontFamily = e.target.value;
            updatePreview();
          },
          children: [
            /* @__PURE__ */ jsxDEV("option", { value: "Arial", children: "Arial" }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 35,
              columnNumber: 11
            }),
            /* @__PURE__ */ jsxDEV("option", { value: "Times New Roman", children: "Times New Roman" }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 36,
              columnNumber: 11
            }),
            /* @__PURE__ */ jsxDEV("option", { value: "Courier New", children: "Courier New" }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 37,
              columnNumber: 11
            }),
            /* @__PURE__ */ jsxDEV("option", { value: "Georgia", children: "Georgia" }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 38,
              columnNumber: 11
            }),
            /* @__PURE__ */ jsxDEV("option", { value: "Verdana", children: "Verdana" }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 39,
              columnNumber: 11
            })
          ]
        },
        void 0,
        true,
        {
          fileName: "<stdin>",
          lineNumber: 28,
          columnNumber: 9
        }
      ),
      /* @__PURE__ */ jsxDEV(
        "input",
        {
          type: "number",
          id: "fontSize",
          min: "8",
          max: "72",
          value: controls.fontSize,
          onChange: (e) => {
            controls.fontSize = parseInt(e.target.value);
            updatePreview();
          }
        },
        void 0,
        false,
        {
          fileName: "<stdin>",
          lineNumber: 41,
          columnNumber: 9
        }
      ),
      /* @__PURE__ */ jsxDEV(
        "input",
        {
          type: "color",
          id: "textColor",
          value: controls.color,
          onChange: (e) => {
            controls.color = e.target.value;
            updatePreview();
          }
        },
        void 0,
        false,
        {
          fileName: "<stdin>",
          lineNumber: 52,
          columnNumber: 9
        }
      )
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 27,
      columnNumber: 7
    }),
    /* @__PURE__ */ jsxDEV("div", { style: { display: "flex", gap: "0.5rem", marginTop: "0.5rem" }, children: [
      /* @__PURE__ */ jsxDEV("button", { onClick: onCommit, children: "Apply" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 63,
        columnNumber: 9
      }),
      /* @__PURE__ */ jsxDEV("button", { onClick: onCancel, children: "Cancel" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 64,
        columnNumber: 9
      })
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 62,
      columnNumber: 7
    })
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 20,
    columnNumber: 5
  });
};
window.TextControls = TextControls;
var stdin_default = TextControls;
export {
  stdin_default as default
};
