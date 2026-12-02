# ICO Editor Add-in for twinBASIC

A built-in-style icon editor for the twinBASIC IDE, implemented using the **twinBASIC (tB) extensibility API**. It lets you create and edit Windows `.ico` resources directly in the IDE.

## Features

- Edit multiple icon resolutions, from **16×16 to 256×256**, with live previews.
- Pixel-art tools including pencil, eraser, fill, eyedropper, shapes, gradient, colour replacement, and rectangular/lasso selection.
- Foreground/background colours, transparency (alpha), palette, zoom, and optional pixel grid.
- Undo/redo plus image operations such as flip, rotate, shift, invert, copy to all sizes, and resample.
- Preserve which resolutions are included in the ICO file; generated previews are not automatically saved as additional frames.
- UI colours adapt to the IDE's light and dark themes.

## How it works

`IcoEditorDesigner` implements the extensibility API's `Designer` interface. It uses `DesignerHost` to build its editor UI with `HtmlElement` controls, registers drawing tools through `DesignerHost.Toolbox`, and handles document byte data through designer lifecycle callbacks. The add-in decodes ICO data into editable pixel buffers and writes updated icon data back to the host document.

This project demonstrates how the **tB extensibility API** can support a fully interactive custom file designer within the twinBASIC IDE.
