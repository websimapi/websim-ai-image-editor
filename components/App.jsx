import { jsxDEV } from "react/jsx-dev-runtime";
import React from "react";
import ImageEditor from "./ImageEditor";
import Gallery from "./Gallery";
import { useWebsimSocket } from "../hooks/useWebsimSocket";
const App = () => {
  const room = useWebsimSocket();
  if (!room) {
    return /* @__PURE__ */ jsxDEV("div", { children: "Loading..." }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 10,
      columnNumber: 12
    });
  }
  return /* @__PURE__ */ jsxDEV("div", { className: "container", children: [
    /* @__PURE__ */ jsxDEV("h1", { children: "AI Image Editor" }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 15,
      columnNumber: 7
    }),
    /* @__PURE__ */ jsxDEV(ImageEditor, { room }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 16,
      columnNumber: 7
    }),
    /* @__PURE__ */ jsxDEV(Gallery, { room }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 17,
      columnNumber: 7
    })
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 14,
    columnNumber: 5
  });
};
var stdin_default = App;
export {
  stdin_default as default
};
