import { jsxDEV } from "react/jsx-dev-runtime";
import React from "react";
import PromptHistory from "./PromptHistory";
import { useGallery } from "../hooks/useGallery";
const Gallery = ({ room }) => {
  const {
    images,
    currentPage,
    totalPages,
    currentTab,
    searchTerm,
    userFilter,
    handleTabChange,
    handleSearch,
    handlePageChange,
    handleUserFilter,
    clearUserFilter,
    handleImageClick,
    handleImageEdit,
    handleImageDelete
  } = useGallery(room);
  return /* @__PURE__ */ jsxDEV("div", { className: "gallery-container", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "gallery-header", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "gallery-tabs", children: [
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            className: `gallery-tab ${currentTab === "recent" ? "active" : ""}`,
            onClick: () => handleTabChange("recent"),
            children: "Recent"
          },
          void 0,
          false,
          {
            fileName: "<stdin>",
            lineNumber: 27,
            columnNumber: 11
          }
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            className: `gallery-tab ${currentTab === "popular" ? "active" : ""}`,
            onClick: () => handleTabChange("popular"),
            children: "Popular"
          },
          void 0,
          false,
          {
            fileName: "<stdin>",
            lineNumber: 33,
            columnNumber: 11
          }
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            className: `gallery-tab ${currentTab === "my" ? "active" : ""}`,
            onClick: () => handleTabChange("my"),
            children: "My Images"
          },
          void 0,
          false,
          {
            fileName: "<stdin>",
            lineNumber: 39,
            columnNumber: 11
          }
        )
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 26,
        columnNumber: 9
      }),
      userFilter && /* @__PURE__ */ jsxDEV("div", { id: "userFilterInfo", style: { display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1rem", backgroundColor: "rgba(255,255,255,0.1)", padding: "0.5rem 1rem", borderRadius: "4px" }, children: [
        /* @__PURE__ */ jsxDEV("span", { children: [
          "Showing images by: ",
          /* @__PURE__ */ jsxDEV("strong", { id: "userFilterName", children: userFilter }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 49,
            columnNumber: 38
          })
        ] }, void 0, true, {
          fileName: "<stdin>",
          lineNumber: 49,
          columnNumber: 13
        }),
        /* @__PURE__ */ jsxDEV("button", { className: "clear-filter-button", onClick: clearUserFilter, children: "Clear Filter" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 50,
          columnNumber: 13
        })
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 48,
        columnNumber: 11
      }),
      /* @__PURE__ */ jsxDEV("div", { className: "search-container", children: [
        /* @__PURE__ */ jsxDEV(
          "input",
          {
            type: "text",
            id: "gallerySearch",
            placeholder: "Search images...",
            value: searchTerm,
            onChange: handleSearch
          },
          void 0,
          false,
          {
            fileName: "<stdin>",
            lineNumber: 55,
            columnNumber: 11
          }
        ),
        /* @__PURE__ */ jsxDEV("svg", { className: "search-icon", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsxDEV("path", { d: "M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M13.96,12.29L11.21,15.83L9.25,13.47L6.5,17H17.5L13.96,12.29Z" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 63,
          columnNumber: 13
        }) }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 62,
          columnNumber: 11
        })
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 54,
        columnNumber: 9
      })
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 25,
      columnNumber: 7
    }),
    /* @__PURE__ */ jsxDEV("div", { id: "gallery", className: "gallery", children: images.map((image) => /* @__PURE__ */ jsxDEV("div", { className: "gallery-item", children: [
      /* @__PURE__ */ jsxDEV(
        "div",
        {
          className: "gallery-item-image",
          style: { backgroundImage: `url(${image.imageUrl})` },
          onClick: () => handleImageClick(image.id),
          role: "img",
          "aria-label": image.prompt
        },
        void 0,
        false,
        {
          fileName: "<stdin>",
          lineNumber: 71,
          columnNumber: 13
        }
      ),
      /* @__PURE__ */ jsxDEV("div", { className: "metadata", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "image-title", style: { cursor: "pointer" }, children: image.title || image.prompt }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 79,
          columnNumber: 15
        }),
        /* @__PURE__ */ jsxDEV(PromptHistory, { history: image.promptHistory, onUserClick: handleUserFilter }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 80,
          columnNumber: 15
        }),
        /* @__PURE__ */ jsxDEV("div", { children: [
          "by ",
          image.username
        ] }, void 0, true, {
          fileName: "<stdin>",
          lineNumber: 81,
          columnNumber: 15
        }),
        /* @__PURE__ */ jsxDEV("div", { children: new Date(image.created_at).toLocaleDateString() }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 82,
          columnNumber: 15
        })
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 78,
        columnNumber: 13
      }),
      image.username === room.party.client.username && /* @__PURE__ */ jsxDEV("div", { className: "gallery-item-controls", children: [
        /* @__PURE__ */ jsxDEV("button", { className: "edit-button", onClick: () => handleImageEdit(image.id), children: /* @__PURE__ */ jsxDEV("svg", { viewBox: "0 0 24 24", children: /* @__PURE__ */ jsxDEV("path", { d: "M20.71,7L12,2.35L6.34,8C4.78,9.56 4.78,12.11 6.34,13.66L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M13.96,12.29L11.21,15.83L9.25,13.47L6.5,17H17.5L13.96,12.29Z" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 89,
          columnNumber: 21
        }) }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 88,
          columnNumber: 19
        }) }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 87,
          columnNumber: 17
        }),
        /* @__PURE__ */ jsxDEV("button", { className: "delete-button", onClick: () => handleImageDelete(image.id), children: /* @__PURE__ */ jsxDEV("svg", { viewBox: "0 0 24 24", children: /* @__PURE__ */ jsxDEV("path", { d: "M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 94,
          columnNumber: 21
        }) }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 93,
          columnNumber: 19
        }) }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 92,
          columnNumber: 17
        })
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 86,
        columnNumber: 15
      })
    ] }, image.id, true, {
      fileName: "<stdin>",
      lineNumber: 70,
      columnNumber: 11
    })) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 68,
      columnNumber: 7
    }),
    /* @__PURE__ */ jsxDEV("div", { className: "gallery-pagination", children: [
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          className: "pagination-button",
          id: "prevPage",
          onClick: () => handlePageChange(-1),
          disabled: currentPage === 1,
          children: "Previous"
        },
        void 0,
        false,
        {
          fileName: "<stdin>",
          lineNumber: 104,
          columnNumber: 9
        }
      ),
      /* @__PURE__ */ jsxDEV("span", { id: "pageInfo", children: [
        "Page ",
        currentPage,
        " of ",
        totalPages
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 112,
        columnNumber: 9
      }),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          className: "pagination-button",
          id: "nextPage",
          onClick: () => handlePageChange(1),
          disabled: currentPage === totalPages,
          children: "Next"
        },
        void 0,
        false,
        {
          fileName: "<stdin>",
          lineNumber: 113,
          columnNumber: 9
        }
      )
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 103,
      columnNumber: 7
    })
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 24,
    columnNumber: 5
  });
};
var stdin_default = Gallery;
export {
  stdin_default as default
};
