# Diff Compare Add-in

A side-by-side text comparison add-in for the **twinBASIC IDE**, built using the **twinBASIC (tB) extensibility API**.

## Features

- Compares original and modified text files in an IDE designer tab.
- Uses the IDE's built-in **Monaco diff editor** (`monacoDiff`) to display differences.
- Supports comparing local files and an original text snapshot supplied from another twinBASIC process.
- Shows file names (and process/project labels for remote comparisons) above each pane.
- Adapts its header colours to the IDE's light and dark themes.

## Implementation

`DiffCompareDesigner` implements the extensibility API's `Designer` interface. It reads local file contents through `Host.FileSystem.ResolvePath`, or accepts original text passed in from a remote process. When attached, it builds its UI with `DesignerHost.RootDomElement`, applies theme-aware CSS through `DesignerHost.ApplyCss`, and passes both texts to the embedded `monacoDiff` editor with `setOriginalValue` and `setModifiedValue`.

The designer is provided with a `DiffCompareAddIn` host reference; the surrounding add-in is responsible for opening comparisons and supplying the source paths or remote text.
