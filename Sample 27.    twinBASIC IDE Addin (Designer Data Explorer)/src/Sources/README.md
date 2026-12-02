# Data Explorer for twinBASIC

A read-only database browser implemented as a **twinBASIC IDE add-in**. Data Explorer registers a custom `.tbdata` designer and uses the new **Hypergrid** element exposed through the add-in extensibility API to display database results.

The project is also a working example of integrating Hypergrid with a twinBASIC `DesignerHost`: creating the control, handling its data-request events, and calling its controller API. Since this API is not yet publicly documented, the notes below describe **the methods and events exercised by this project's source**, rather than a complete or official Hypergrid specification.

## What it does

- Adds **Add DATA EXPLORER (.tbdata)** to the Project Explorer menu and registers a designer for `.tbdata` files.
- Opens a database using an **ADO connection string** and displays a table, saved query or SQL statement.
- Provides read-only browsing with column sorting, filtering, resizing, row selection and a column-header context menu.
- Supports refresh, adjustable zoom, null markers, alternating row colours and grid lines.
- Copies selected rows or all rows as **JSON, CSV or TSV**.
- Persists datasource configuration and view preferences in the `.tbdata` file.
- Fetches requested row ranges on background worker threads instead of passing live ADO recordsets across threads.
- For eligible SQL Server sources, uses server-side `OFFSET … FETCH` pagination. Other supported sources use an ADO recordset and a materialised row cache for range requests.

The datasource is **not edited**: there are no insert, update or delete operations in the intended Hypergrid workflow. The add-in implements its own menus, data-access logic and persistence; Hypergrid is the rendering/selection control.

## Getting started

1. Build/load the Data Explorer add-in in a compatible twinBASIC IDE build that exposes the `datasheet` designer element and controller.
2. In Project Explorer, choose **Add DATA EXPLORER (.tbdata)**.
3. Open the new file and configure an ADO connection string and **Source** (table, query or SQL statement).
4. Optionally supply **Base Table** for an eligible SQL Server SELECT and adjust the timeout.
5. Apply the settings to load the grid. Use the column-header context menu for sorting/filtering and **Tools** for copy and display options.

Your machine must have the corresponding ADO/OLE DB/ODBC provider or driver installed. The connection dialog includes example strings for Access, SQLite, SQL Server, MySQL, MariaDB, PostgreSQL and ODBC DSNs; these are templates, not a guarantee that every provider supports every feature.

## Hypergrid extensibility API (observed in this project)

### Create and initialise the control

The add-in creates a `datasheet` DOM element under the designer's root DOM, registers event callbacks on that root, and calls `Ready()` to initialise the controller:

```vb
With DesignerHostSite.RootDomElement
    Set mHypergridElement = .ChildDomElements.Add("MyDatasheet", "datasheet")
    .AddEventListener("onGetInfo", AddressOf OnGetInfo)
    .AddEventListener("onGetRows", AddressOf OnGetRows)
    .AddEventListener("onRightClickColumnHeader", AddressOf OnRightClickColumnHeader)
    .AddEventListener("onChangedColumnWidths", AddressOf OnChangedColumnWidths)
    .Properties.Ready()
End With

' Ready creates the controller; this explicitly starts loading.
DesignerHostSite.RootDomElement.Properties.controller.loadData()
```

**Important:** In the API version used here, `Ready()` does **not** automatically request grid data. Call `controller.loadData()` explicitly, after the datasource is valid. The implementation avoids loading an empty schema after a connection failure, because subsequent schema changes may be rejected. Once initialised, `refresh()` is used when the column schema stays the same.

### Events

Events are registered with `AddEventListener` and handled by procedures taking `HtmlEventProperties`. The payload and response formats below are what **Data Explorer uses**.

| Event | Input read by this add-in | Handler responsibility |
| --- | --- | --- |
| `onGetInfo` | No event-specific data required | Resolve a JSON string describing the row count and column metadata. |
| `onGetRows` | `e.start`, `e.end` | Resolve a JSON string containing positional row arrays for the requested range. |
| `onRightClickColumnHeader` | `e.columnIndex`, `e.clientX`, `e.clientY` | Show the add-in's own context menu for the selected column. |
| `onChangedColumnWidths` | Notification only; no widths payload used | Read `controller.getColumnWidths()`, persist the returned JSON string, and resolve `"OK"`. |

#### `onGetInfo`: metadata

The handler resolves JSON through `e.AsyncResultResolver.Resolve(...)`, for example:

```json
{
  "recordCount": 2,
  "columns": [
    { "name": "ID", "type": "integer", "nullable": false },
    { "name": "Name", "type": "string", "nullable": true },
    { "name": "Active", "type": "boolean", "nullable": true }
  ]
}
```

This example's type mapper emits `integer` for selected small/integer ADO types, `boolean` for ADO Boolean, and `string` for everything else (including dates, decimals and 64-bit values). These are **the types used here**, not an exhaustive catalogue of possible Hypergrid column types. When there is no datasource, the implementation resolves `{"recordCount":0,"columns":[]}`.

#### `onGetRows`: ranged data

`e.start` is a **zero-based inclusive** row index, and `e.end` is **exclusive**. For example, `[0, 2)` requests the first two rows. The response is a JSON array of arrays in the same order as the columns supplied by `onGetInfo`:

```json
[
  [1, "Alice", true],
  [2, "Bob", null]
]
```

The handler can retain `e.AsyncResultResolver` and resolve it later from an asynchronous worker. This project uses `GetRowsThread` to obtain the range, with a separate ADO connection for the worker. An error is returned as JSON with an `error` property. The source also uses `[start, end)` ranges for its internal range reader; note that `getSelectedRows()` uses a different convention (below).

#### `onRightClickColumnHeader`: context-menu notification

`e.columnIndex` identifies the **zero-based column**; `e.clientX` and `e.clientY` are used to position the add-in's custom menu. Sorting and filtering are **implemented by Data Explorer**, not by this event itself. After changing the view, the add-in refreshes the grid and updates its sort/filter indicators through the controller.

#### `onChangedColumnWidths`: width notification

The handler **does not parse widths from the event**. It calls `controller.getColumnWidths()` to obtain a JSON string, stores it in `.tbdata`, and passes the same string to `setColumnWidths(...)` when restoring the view. The handler responds using `e.AsyncResultResolver.Resolve("OK")`.

### Controller methods used

Calls are made through `DesignerHostSite.RootDomElement.Properties.controller` after `Ready()`.

| Method | Use in Data Explorer |
| --- | --- |
| `loadData()` | Begin initial metadata/row loading. |
| `refresh()` | Re-read/refetch after a refresh or view change without changing the column schema. |
| `setTimeout(milliseconds)` | Set request timeout (configured in seconds; converted to milliseconds). |
| `setZoom(percent)` | Change grid zoom; this add-in restricts saved zoom to 25–400%. |
| `showNulls(boolean)` | Toggle visual indication of null values. |
| `showAlternateRowColors(boolean)` | Toggle alternating row colours. |
| `showGridLines(boolean)` | Toggle grid lines. |
| `getColumnWidths()` | Obtain the current width-map JSON string. |
| `setColumnWidths(jsonString)` | Restore saved column widths. |
| `autoFitColumnWidths()` | Automatically size columns. |
| `resetColumnWidths()` | Reset column widths. |
| `setColumnIsSorted(columnIndex, boolean)` | Set a visual sort indicator on a zero-based column. |
| `setColumnIsFiltered(columnIndex, boolean)` | Set a visual filter indicator on a zero-based column. |
| `getSelectedRows()` | Return the selection used by the add-in's copy command. |
| `flashMessage(message, durationMs)` | Display a transient message, e.g. copy confirmation. |

**Selection format:** in this implementation `getSelectedRows()` returns a string such as `"3:5"`, representing an **inclusive**, contiguous selection of rows 3, 4 and 5. The add-in converts this to the half-open range `[3, 6)` before fetching data. This format is inferred from the working integration and should be checked against future API changes.

Example controller calls:

```vb
With DesignerHostSite.RootDomElement.Properties.controller
    .setTimeout(60000)
    .setZoom(100)
    .showAlternateRowColors(True)
    .showGridLines(True)
    .loadData()
End With

' After applying a sort/filter or refreshing an unchanged schema:
DesignerHostSite.RootDomElement.Properties.controller.refresh()
```

### Event/response lifecycle

1. Initialise the DOM and event listeners, then call `Ready()`.
2. Validate/bind the datasource and configure the controller.
3. Call `loadData()`; Hypergrid asks for metadata via `onGetInfo`.
4. Hypergrid requests visible data ranges via `onGetRows`; the add-in resolves each request with positional JSON rows.
5. The add-in handles header right-clicks, saves width changes, and uses controller methods for display state.
6. On a view change, update the datasource-side sort/filter, then call `refresh()` and update sort/filter indicator flags.

## `.tbdata` configuration

A `.tbdata` document is a JSON-backed designer file. Representative configuration (illustrative, not a required complete schema):

```json
{
  "connection": "Provider=MSOLEDBSQL19;Data Source=localhost;Initial Catalog=Example;Integrated Security=SSPI;",
  "source": "dbo.Customers",
  "timeoutSeconds": 60,
  "zoom": 100,
  "showNulls": false,
  "showAlternateRows": true,
  "showGridLines": true
}
```

`baseTable`, `columnWidths`, `sort` and `filters` may also be stored. **Avoid committing real database credentials** in `.tbdata` files or examples. The add-in persists connection strings; choose an appropriate authentication approach for your environment.

## Implementation notes and limitations

- **Read only:** The grid intentionally does not expose record editing through this add-in.
- **Paging:** SQL Server pagination requires a discoverable, single-column primary key in the projected result. The code falls back to the non-paged path when paging is not eligible, such as with composite keys. A custom SQL SELECT has additional conservative restrictions.
- **Row counts:** The paged path obtains a `COUNT_BIG` result and supports counts up to the signed 32-bit limit enforced by the code.
- **Threading:** Background row readers must not access DOM/`HtmlElement` objects or share live ADO connection/recordset objects from the designer thread.
- **Column schema:** Treat `loadData()` and `refresh()` differently; when settings change the schema, the add-in uses the initialisation path rather than relying on an ordinary refresh.
- **Data representation:** The metadata mapper uses three grid types. Large/exact numerics and dates are carried as strings; binary content is represented as a placeholder rather than editable binary data.
- **API maturity:** These are observed API names and contracts for the build used by this project. Other supported events, parameters, return types and stability guarantees are **not established by this source**.

---

*Unofficial Hypergrid integration notes, derived from the Data Explorer twinBASIC source. Not a substitute for future official twinBASIC extensibility documentation.*
