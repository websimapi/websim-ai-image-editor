import { jsxDEV } from "react/jsx-dev-runtime";
import React, { useState, useRef, useEffect } from "react";
import TextControls from "./TextControls";
import { useImageEditor } from "../hooks/useImageEditor";
const ImageEditor = ({ room }) => {
  const {
    currentImage,
    canvas,
    handleImageGenerate,
    handleImageUpload,
    handleToolSelect,
    handleSaveImage,
    handleAddToGallery,
    handleColorChange,
    textControls,
    isLoading,
    handleCanvasClick
  } = useImageEditor(room);
  return /* @__PURE__ */ jsxDEV("div", { className: "editor-section", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "input-group", children: [
      /* @__PURE__ */ jsxDEV("select", { id: "prefixPrompt", children: [
        /* @__PURE__ */ jsxDEV("option", { value: "", children: "Select Prefix..." }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 24,
          columnNumber: 11
        }),
        /* @__PURE__ */ jsxDEV("option", { value: "HD ", children: "HD" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 25,
          columnNumber: 11
        }),
        /* @__PURE__ */ jsxDEV("option", { value: "4K ", children: "4K" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 26,
          columnNumber: 11
        }),
        /* @__PURE__ */ jsxDEV("option", { value: "Cartoon style ", children: "Cartoon" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 27,
          columnNumber: 11
        }),
        /* @__PURE__ */ jsxDEV("option", { value: "Realistic ", children: "Realistic" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 28,
          columnNumber: 11
        }),
        /* @__PURE__ */ jsxDEV("option", { value: "Photorealistic ", children: "Photorealistic" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 29,
          columnNumber: 11
        }),
        /* @__PURE__ */ jsxDEV("option", { value: "Black and white ", children: "Black & White" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 30,
          columnNumber: 11
        }),
        /* @__PURE__ */ jsxDEV("option", { value: "Vintage ", children: "Vintage" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 31,
          columnNumber: 11
        }),
        /* @__PURE__ */ jsxDEV("option", { value: "Anime style ", children: "Anime" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 32,
          columnNumber: 11
        })
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 23,
        columnNumber: 9
      }),
      /* @__PURE__ */ jsxDEV(
        "input",
        {
          type: "text",
          id: "promptInput",
          placeholder: "Enter your image prompt here...",
          onKeyPress: (e) => e.key === "Enter" && handleImageGenerate()
        },
        void 0,
        false,
        {
          fileName: "<stdin>",
          lineNumber: 35,
          columnNumber: 9
        }
      ),
      /* @__PURE__ */ jsxDEV("select", { id: "suffixPrompt", children: [
        /* @__PURE__ */ jsxDEV("option", { value: "", children: "Select Suffix..." }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 43,
          columnNumber: 11
        }),
        /* @__PURE__ */ jsxDEV("option", { value: ", white background", children: "White Background" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 44,
          columnNumber: 11
        }),
        /* @__PURE__ */ jsxDEV("option", { value: ", black background", children: "Black Background" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 45,
          columnNumber: 11
        }),
        /* @__PURE__ */ jsxDEV("option", { value: ", green background", children: "Green Background" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 46,
          columnNumber: 11
        }),
        /* @__PURE__ */ jsxDEV("option", { value: ", blue background", children: "Blue Background" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 47,
          columnNumber: 11
        }),
        /* @__PURE__ */ jsxDEV("option", { value: ", high quality", children: "High Quality" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 48,
          columnNumber: 11
        }),
        /* @__PURE__ */ jsxDEV("option", { value: ", detailed", children: "Detailed" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 49,
          columnNumber: 11
        }),
        /* @__PURE__ */ jsxDEV("option", { value: ", 8K", children: "8K" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 50,
          columnNumber: 11
        }),
        /* @__PURE__ */ jsxDEV("option", { value: ", professional lighting", children: "Professional Lighting" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 51,
          columnNumber: 11
        })
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 42,
        columnNumber: 9
      }),
      /* @__PURE__ */ jsxDEV("button", { onClick: handleImageGenerate, children: "Generate" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 54,
        columnNumber: 9
      }),
      /* @__PURE__ */ jsxDEV(
        "input",
        {
          type: "file",
          id: "imageUpload",
          accept: "image/*",
          onChange: handleImageUpload,
          style: { display: "none" }
        },
        void 0,
        false,
        {
          fileName: "<stdin>",
          lineNumber: 56,
          columnNumber: 9
        }
      ),
      /* @__PURE__ */ jsxDEV("button", { onClick: () => document.getElementById("imageUpload").click(), children: "Load Image" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 63,
        columnNumber: 9
      })
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 22,
      columnNumber: 7
    }),
    /* @__PURE__ */ jsxDEV("div", { className: "image-container", children: [
      isLoading && /* @__PURE__ */ jsxDEV("div", { className: "loading" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 69,
        columnNumber: 23
      }),
      !currentImage && !isLoading && /* @__PURE__ */ jsxDEV("div", { className: "placeholder-text", children: "Enter a prompt to generate an image or load one from your device" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 71,
        columnNumber: 11
      }),
      /* @__PURE__ */ jsxDEV(
        "canvas",
        {
          ref: canvas,
          onClick: handleCanvasClick,
          style: { display: currentImage ? "block" : "none" }
        },
        void 0,
        false,
        {
          fileName: "<stdin>",
          lineNumber: 75,
          columnNumber: 9
        }
      ),
      currentImage && /* @__PURE__ */ jsxDEV("div", { className: "editor-controls", children: /* @__PURE__ */ jsxDEV("div", { className: "tool-group", children: [
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            className: "tool-button",
            onClick: () => handleToolSelect("magicWand"),
            id: "magicWandTool",
            "data-tooltip": "Magic Wand",
            children: /* @__PURE__ */ jsxDEV("svg", { viewBox: "0 0 24 24", children: /* @__PURE__ */ jsxDEV("path", { d: "M7,5L3,9L9,15L13,11L7,5M16,12L12,16L14,18L18,14L16,12M12.8,2.6L16,5.8L18.6,3.2L15.4,0L12.8,2.6M21.4,11.6L24,14.2L21.4,16.8L18.8,14.2L21.4,11.6M0,18L3,21L5.6,18.4L2.6,15.4L0,18Z" }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 91,
              columnNumber: 19
            }) }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 90,
              columnNumber: 17
            })
          },
          void 0,
          false,
          {
            fileName: "<stdin>",
            lineNumber: 84,
            columnNumber: 15
          }
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            className: "tool-button",
            onClick: () => handleToolSelect("fillSelection"),
            id: "fillSelectionTool",
            "data-tooltip": "Fill Selection",
            children: /* @__PURE__ */ jsxDEV("svg", { viewBox: "0 0 24 24", children: /* @__PURE__ */ jsxDEV("path", { d: "M19,11.5C19,11.5 17,13.67 17,15A2,2 0 0,0 19,17A2,2 0 0,0 21,15C21,13.67 19,11.5 19,11.5M5.21,10L10,5.21L14.79,10M16.56,8.94L7.62,0L6.21,1.41L8.59,3.79L3.44,8.94C2.85,9.5 2.85,10.47 3.44,11.06L8.94,16.56C9.23,16.85 9.62,17 10,17C10.38,17 10.77,16.85 11.06,16.56L16.56,11.06C17.15,10.47 17.15,9.5 16.56,8.94Z" }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 102,
              columnNumber: 19
            }) }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 101,
              columnNumber: 17
            })
          },
          void 0,
          false,
          {
            fileName: "<stdin>",
            lineNumber: 95,
            columnNumber: 15
          }
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            className: "tool-button",
            onClick: () => handleToolSelect("setAlpha"),
            id: "setAlphaTool",
            "data-tooltip": "Set Alpha",
            children: /* @__PURE__ */ jsxDEV("svg", { viewBox: "0 0 24 24", children: /* @__PURE__ */ jsxDEV("path", { d: "M17.66,8L12,2.35L6.34,8C4.78,9.56 4.78,12.11 6.34,13.66L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M13.96,12.29L11.21,15.83L9.25,13.47L6.5,17H17.5L13.96,12.29Z" }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 113,
              columnNumber: 19
            }) }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 112,
              columnNumber: 17
            })
          },
          void 0,
          false,
          {
            fileName: "<stdin>",
            lineNumber: 106,
            columnNumber: 15
          }
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            className: "tool-button",
            onClick: () => handleToolSelect("fillWithImage"),
            id: "fillWithImageTool",
            "data-tooltip": "Fill with Generated Image",
            children: /* @__PURE__ */ jsxDEV("svg", { viewBox: "0 0 24 24", children: /* @__PURE__ */ jsxDEV("path", { d: "M19,19H5V5H19M19,3H5A2,2 0 0,0 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3M13.96,12.29L11.21,15.83L9.25,13.47L6.5,17H17.5L13.96,12.29Z" }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 124,
              columnNumber: 19
            }) }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 123,
              columnNumber: 17
            })
          },
          void 0,
          false,
          {
            fileName: "<stdin>",
            lineNumber: 117,
            columnNumber: 15
          }
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            className: "tool-button",
            onClick: () => handleToolSelect("text"),
            id: "textTool",
            "data-tooltip": "Add Text",
            children: /* @__PURE__ */ jsxDEV("svg", { viewBox: "0 0 24 24", children: /* @__PURE__ */ jsxDEV("path", { d: "M18.5,4L19.66,8.35L18.7,8.61C18.25,7.74 17.79,6.87 17.26,6.43C16.73,6 16.11,6 15.5,6H13V16.5C13,17 13,17.5 13.33,17.75C13.67,18 14.33,18 15,18V19H9V18C9.67,18 10.33,18 10.67,17.75C11,17.5 11,17 11,16.5V6H8.5C7.89,6 7.27,6 6.74,6.43C6.21,6.87 5.75,7.74 5.3,8.61L4.34,8.35L5.5,4H18.5Z" }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 135,
              columnNumber: 19
            }) }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 134,
              columnNumber: 17
            })
          },
          void 0,
          false,
          {
            fileName: "<stdin>",
            lineNumber: 128,
            columnNumber: 15
          }
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            className: "tool-button",
            onClick: () => handleToolSelect("clearSelection"),
            id: "clearSelectionTool",
            "data-tooltip": "Clear Selection",
            children: /* @__PURE__ */ jsxDEV("svg", { viewBox: "0 0 24 24", children: /* @__PURE__ */ jsxDEV("path", { d: "M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z" }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 146,
              columnNumber: 19
            }) }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 145,
              columnNumber: 17
            })
          },
          void 0,
          false,
          {
            fileName: "<stdin>",
            lineNumber: 139,
            columnNumber: 15
          }
        ),
        /* @__PURE__ */ jsxDEV("div", { className: "color-display", children: [
          /* @__PURE__ */ jsxDEV(
            "div",
            {
              className: "color-preview",
              id: "colorPreview",
              style: { backgroundColor: "#ffffff" }
            },
            void 0,
            false,
            {
              fileName: "<stdin>",
              lineNumber: 151,
              columnNumber: 17
            }
          ),
          /* @__PURE__ */ jsxDEV(
            "input",
            {
              type: "color",
              className: "color-picker",
              id: "colorPicker",
              value: "#ffffff",
              onChange: handleColorChange
            },
            void 0,
            false,
            {
              fileName: "<stdin>",
              lineNumber: 156,
              columnNumber: 17
            }
          ),
          /* @__PURE__ */ jsxDEV("span", { className: "color-value", id: "colorValue", children: "#FFFFFF" }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 163,
            columnNumber: 17
          })
        ] }, void 0, true, {
          fileName: "<stdin>",
          lineNumber: 150,
          columnNumber: 15
        })
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 83,
        columnNumber: 13
      }) }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 82,
        columnNumber: 11
      })
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 68,
      columnNumber: 7
    }),
    /* @__PURE__ */ jsxDEV(
      TextControls,
      {
        controls: textControls,
        onCommit: () => handleToolSelect("commitText"),
        onCancel: () => handleToolSelect("cancelText")
      },
      void 0,
      false,
      {
        fileName: "<stdin>",
        lineNumber: 170,
        columnNumber: 7
      }
    ),
    /* @__PURE__ */ jsxDEV("button", { onClick: handleSaveImage, children: "Save Image" }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 176,
      columnNumber: 7
    }),
    /* @__PURE__ */ jsxDEV("button", { onClick: handleAddToGallery, children: "Add to Gallery" }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 177,
      columnNumber: 7
    })
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 21,
    columnNumber: 5
  });
};
var stdin_default = ImageEditor;
export {
  stdin_default as default
};
