# Hex Editor Add-in

A binary/hex editor add-in for **twinBASIC (tB)**, built using the **tB extensibility API**. It integrates with the IDE as a custom `Designer`, using the designer host to display an interactive editor and read/write binary document data.

## Features

- Side-by-side hexadecimal and ASCII editing, with insert and overwrite modes.
- Configurable bytes per row and byte grouping (Byte, Integer, Long, LongLong).
- Find and replace using hex bytes, ASCII text, or UTF-16LE text.
- Selection, clipboard operations, undo/redo, and navigation to a hex offset.
- Virtualized scrolling and highlighting of bytes changed since the last save.

## Implementation

`HexEditorDesigner` implements the tB `Designer` interface. It builds its UI through `DesignerHost.RootDomElement`, styles it with `DesignerHost.ApplyCss`, and handles interactions through DOM event callbacks. Binary content is held in a separate `HexEditorBuffer` rather than in the UI's HTML; edits are sent back to the IDE using `DesignerHost.SetFileData`.

This source is the main designer implementation and depends on supporting add-in and buffer classes, including `HexEditorAddin` and `HexEditorBuffer`.
