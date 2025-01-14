import { jsxDEV } from "react/jsx-dev-runtime";
import React from "react";
const { useState } = React;
const PromptHistory = ({ history, onUserClick }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  if (!history || history.length <= 1) return null;
  return /* @__PURE__ */ jsxDEV("div", { className: `prompt-history ${isExpanded ? "expanded" : ""}`, children: [
    /* @__PURE__ */ jsxDEV("div", { className: "prompt-history-header", onClick: () => setIsExpanded(!isExpanded), children: [
      /* @__PURE__ */ jsxDEV("span", { children: [
        "Modification History (",
        history.length - 1,
        ")"
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 13,
        columnNumber: 9
      }),
      /* @__PURE__ */ jsxDEV("span", { className: "expand-icon", children: "\u25BC" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 14,
        columnNumber: 9
      })
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 12,
      columnNumber: 7
    }),
    /* @__PURE__ */ jsxDEV("div", { className: "prompt-history-entries", children: history.slice(1).map((entry, index) => /* @__PURE__ */ jsxDEV("div", { className: "prompt-history-entry", children: [
      /* @__PURE__ */ jsxDEV("div", { children: entry.prompt }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 19,
        columnNumber: 13
      }),
      entry.modifications && entry.type === "text" && /* @__PURE__ */ jsxDEV("div", { style: { fontSize: "0.8em", color: "#999" }, children: [
        'Added text: "',
        entry.modifications.text,
        '" (Font: ',
        entry.modifications.font,
        ", Size: ",
        entry.modifications.size,
        ")"
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 21,
        columnNumber: 15
      }),
      /* @__PURE__ */ jsxDEV("div", { className: "by-user", children: [
        "by ",
        /* @__PURE__ */ jsxDEV(
          "span",
          {
            className: "username-link",
            onClick: (e) => {
              e.stopPropagation();
              onUserClick(entry.username);
            },
            children: entry.username
          },
          void 0,
          false,
          {
            fileName: "<stdin>",
            lineNumber: 27,
            columnNumber: 18
          }
        )
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 26,
        columnNumber: 13
      })
    ] }, index, true, {
      fileName: "<stdin>",
      lineNumber: 18,
      columnNumber: 11
    })) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 16,
      columnNumber: 7
    })
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 11,
    columnNumber: 5
  });
};
window.PromptHistory = PromptHistory;
var stdin_default = PromptHistory;
export {
  stdin_default as default
};
