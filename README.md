[![twinBASIC](https://github.com/twinbasic/twinbasic/raw/main/twinBASIClogo1.png)

# Samples

This repository hosts online copies of all the built-in twinBASIC sample projects. The IDE ships with 30 sample projects, in the **Samples** section of the [**New / Open Project**](https://docs.twinbasic.com/tB/IDE/Starting/New-Project) dialog. This readme says how a sample opens, what each one shows, and what it needs before it runs. You do not need to download these to use them, all samples are already included in the IDE and can be opened from that dialog without any additional files from this repository.

## How a sample opens

A sample opens like a template. Double-click its card, or select it and press **Open**. The **New Project Options** box opens first. **Continue** makes the sample as a new project, unsaved, in memory. The first save asks for a file name, and the sample on disk stays as it is. See [What a new project is](https://docs.twinbasic.com/tB/IDE/Starting/New-Project#what-a-new-project-is).

The box’s rows apply to a sample too. The **Project Name** starts as the sample’s own project name, such as `HelloWorldProject` for **HelloWorld**, and **Continue** sets the project’s name, description and application title to the text of the box. 

A card shows the sample’s name without its number, and the cards are in the order of the numbers. The numbering is the IDE’s own: **1a** and **1b** follow **1**, and **10** follows **9**. The documentation names a sample by its number, as in *Sample 6*, so the table below gives both.

## Where a sample builds

**Samples 10 to 16 build into the IDE’s own folder.** Their *Build Output Path* is `${IdePath}\addins\${Architecture}\${ProjectName}.${FileExtension}`, so a build of one installs the add-in in the folder of the running IDE, as `addins\win32` or `addins\win64`. It loads at the next start of the IDE. Holding `Shift` while a project loads stops add-ins loading; see [Opening projects](https://docs.twinbasic.com/tB/IDE/Starting/Opening-Projects#what-happens-as-a-project-loads). [Add Ins](https://docs.twinbasic.com/tB/IDE/AddIns/) describes add-ins.

**Samples 24 to 27 build into your own add-ins folder.** Their *Build Output Path* is `${AppData}\twinBASIC\addins\${Architecture}\${ProjectName}.${FileExtension}`, so a build installs the add-in in `%APPDATA%\twinBASIC\addins\win32` or `win64`, for every IDE you start. The IDE’s own `addins` folder holds a copy of each of these four already, under the same name.

The other samples build into a `Build` folder beside the project’s file, once the project is saved.

## Before you run a sample

Most samples run with **Start** (`F5`) as they are. These need something more.

**Samples 3, 4, 5, 7, 9 to 16 and 24 to 27 are not programs.** Each makes a DLL, a control or a package, so **Start** has nothing to run and ends with a compile error in the console. Build them instead:

- A build of Sample 3, 4, 5 or 9 [registers the file](https://docs.twinbasic.com/tB/IDE/Building/ActiveX-Registration) for the current user, and **Clean** removes the registration. The file must match the program that loads it: for 64-bit Office, choose **win64** in the [build box](https://docs.twinbasic.com/tB/IDE/Building/Build-Configuration).
- The registration of Sample 4 adds it to the VBA editor, and the registration of Sample 5 adds it to Excel and to Access. Each then loads when that program starts.
- Samples 10 to 16 and 24 to 27 install themselves in the IDE, as [Where a sample builds](#where-a-sample-builds) describes.

**Sample 23 has no `Main`,** so **Start** ends with a compile error there too. Open `Main.twin`, put the caret inside `Sub DemoAnimals` and press `F6`. See [Run Or Preview](https://docs.twinbasic.com/tB/IDE/Debugging/Running#run-or-preview).

**Samples 1a, 1b and 9 use a browser engine.** Samples 1a and 9 need the WebView2 Runtime. Sample 1b needs the CEF runtime, which is a separate download: see [Runtime files](https://docs.twinbasic.com/tB/Packages/CEF/#runtime-files). The first form of Samples 1a and 1b opens a web site, so it needs a network connection. Samples 1a and 1b make the folders `tbVirtualHostDemo` and `tbMonacoDemo` in your Documents folder, and Sample 9 makes `tbMonacoActiveXDemo` in your local application data folder. These folders stay after the sample ends.

**Samples 21 and 22 install Windows services,** which needs administrator rights, so they do it only from a built EXE that you start with **Run as administrator**:

- Sample 21 only shows a message box in the IDE. The built EXE offers to install the service, `TBSERVICE000`, which then starts on demand. The sample has no command that removes it. To remove it, run `sc delete TBSERVICE000` from a command prompt started as administrator.
- Sample 22 opens its form in the IDE too, but **Install** refuses there. Its **Uninstall** buttons remove the services. **Launch in-process named pipe server** needs no service, so you can try the form’s named pipes without installing anything.

## See Also

- [New Project](https://docs.twinbasic.com/tB/IDE/Starting/New-Project) – the dialog, and **New Project Options**
- [What Start runs](https://docs.twinbasic.com/tB/IDE/Debugging/Running#what-start-runs) – the startup object, and what **Start** does without one
- [Add Ins](https://docs.twinbasic.com/tB/IDE/AddIns/) – the add-in samples, 10 to 16 and 24 to 27

## The samples

### [0. Reports (Experimental)](https://github.com/twinbasic/samples/tree/main/Sample%200.%20%20%20%20Reports%20%28Experimental%29)

[![Reports (Experimental)](screenshots/sample0-small.png)](screenshots/sample0-full.png)

- **Project type:** Standard EXE
- **What it shows:** A form that opens two [reports](https://docs.twinbasic.com/tB/Packages/VB/Report/). One takes its rows from an ADODB recordset made in memory, the other from a class that implements **ITbRecordset**

### [1. HelloWorld](https://github.com/twinbasic/samples/tree/main/Sample%201.%20%20%20%20HelloWorld)

![HelloWorld](screenshots/sample1.png)

- **Project type:** Standard EXE
- **What it shows:** The smallest program: a `Sub Main` that shows a message box

### [1a. WebView2 Examples](https://github.com/twinbasic/samples/tree/main/Sample%201a.%20%20%20%20WebView2%20Examples)

[![WebView2 Examples](screenshots/sample1a-small.png)](screenshots/sample1a-full.png)

- **Project type:** Standard EXE
- **What it shows:** Four forms on the WebView2 control: a browser with a log of its events, a local web page that exchanges calls with twinBASIC, the Monaco editor with a live preview, and a Markdown preview. Uses the WebView2 package
- **Additional documentation:** the [WebView2 tutorials](https://docs.twinbasic.com/Tutorials/WebView2/)

### [1b. Chromium Embedded Framework Examples](https://github.com/twinbasic/samples/tree/main/Sample%201b.%20%20%20%20Chromium%20Embedded%20Framework%20Examples)

[![Chromium Embedded Framework Examples](screenshots/sample1b-small.png)](screenshots/sample1b-full.png)

- **Project type:** Standard EXE
- **What it shows:** The same four forms on the **CefBrowser** control. Uses the CEF package
- **Additional documentation:** the [CEF tutorials](https://docs.twinbasic.com/Tutorials/CEF/)

### [2. GetIPAddresses](https://github.com/twinbasic/samples/tree/main/Sample%202.%20%20%20%20GetIPAddresses)

![GetIPAddresses](screenshots/sample2.png)

- **Project type:** Standard EXE
- **What it shows:** Calls the Windows API through **Declare**, and shows the machine’s IPv4 addresses in a message box

### [3. MyCodeLibrary](https://github.com/twinbasic/samples/tree/main/Sample%203.%20%20%20%20MyCodeLibrary)

- **Project type:** ActiveX DLL
- **What it shows:** A COM class with one method, for a host such as VBA to call

### [4. MyVBEAddin (NEW with ToolWindow)](https://github.com/twinbasic/samples/tree/main/Sample%204.%20%20%20%20MyVBEAddin%20%28NEW%20with%20ToolWindow%29)

[![MyVBEAddin (NEW with ToolWindow)](screenshots/sample4-small.png)](screenshots/sample4-full.png)

- **Project type:** ActiveX DLL
- **What it shows:** An add-in for the VBA editor: a tool window made from a user control, and an item on the editor’s **Add-Ins** menu that shows or hides it. References the Microsoft Add-In Designer and the VBA Extensibility 5.3 type libraries
- **Additional documentation:** the [FAQ on add-ins](https://docs.twinbasic.com/FAQ#addins)

### [5. MyCOMAddin](https://github.com/twinbasic/samples/tree/main/Sample%205.%20%20%20%20MyCOMAddin)

[![MyCOMAddin](screenshots/sample5-small.png)](screenshots/sample5-full.png)

- **Project type:** ActiveX DLL
- **What it shows:** A COM add-in for Excel and Access: a ribbon tab, *twinBASIC Test*, with a button that shows a message box. References the Microsoft Add-In Designer and the Office 16.0 object library
- **Additional documentation:** the [FAQ on add-ins](https://docs.twinbasic.com/FAQ#addins)

### [6. CustomControls](https://github.com/twinbasic/samples/tree/main/Sample%206.%20%20%20%20CustomControls)

[![CustomControls](screenshots/sample6-small.png)](screenshots/sample6-full.png)

- **Project type:** Standard EXE
- **What it shows:** Ten forms, each opening the next, on the controls of the CustomControls package: anchoring, borders and corners, buttons, a data grid, docking, fill patterns, a slider, text boxes and text rendering
- **Additional documentation:** the [CustomControls tutorial](https://docs.twinbasic.com/Tutorials/CustomControls/)

### [7. Package](https://github.com/twinbasic/samples/tree/main/Sample%207.%20%20%20%20Package)

- **Project type:** Package TWINPACK
- **What it shows:** The smallest package: a class and a module, each with a `Show` method
- **Additional documentation:** [Creating a TWINPACK Package](https://docs.twinbasic.com/Features/Packages/Creating-TWINPACK)

### [8. FilePropertyViewer (CustomControls)](https://github.com/twinbasic/samples/tree/main/Sample%208.%20%20%20%20FilePropertyViewer%20%28CustomControls%29)

[![FilePropertyViewer (CustomControls)](screenshots/sample8-small.png)](screenshots/sample8-full.png)

- **Project type:** Standard EXE
- **What it shows:** A form that asks for a file and lists its properties in a grid. Uses the CustomControls package and the [FileProps](https://docs.twinbasic.com/tB/Packages/Contributed/FileProps/) package

### [9. ActiveX Control WebView2 + Monaco](https://github.com/twinbasic/samples/tree/main/Sample%209.%20%20%20%20ActiveX%20Control%20WebView2%20%2B%20Monaco)

![ActiveX Control WebView2 + Monaco](screenshots/sample9.png)

- **Project type:** ActiveX Control
- **What it shows:** A control for other programs to host. It holds the Monaco editor in a WebView2, with two events and two methods that read and set the text. Uses the WebView2 package
- **Additional documentation:** [Hosting the control in Access](Sample%209.%20%20%20%20ActiveX%20Control%20WebView2%20%2B%20Monaco/VBA-Host.md), and the WebView2 tutorial [Customize the UserDataFolder](https://docs.twinbasic.com/Tutorials/WebView2/Customize-UserDataFolder)

### [10. twinBASIC IDE Addin](https://github.com/twinbasic/samples/tree/main/Sample%2010.%20%20%20%20twinBASIC%20IDE%20Addin)

![twinBASIC IDE Addin](screenshots/sample10.png)

- **Project type:** Standard DLL
- **What it shows:** Two toolbar buttons and a tool window of buttons that call the **Host** object: the project, the DEBUG CONSOLE and the active editor
- **Additional documentation:** [Add Ins](https://docs.twinbasic.com/tB/IDE/AddIns/), the [FAQ on add-ins](https://docs.twinbasic.com/FAQ#addins) and the [tbIDE reference](https://docs.twinbasic.com/tB/Packages/tbIDE/)

### [11. twinBASIC IDE Addin (Chart)](https://github.com/twinbasic/samples/tree/main/Sample%2011.%20%20%20%20twinBASIC%20IDE%20Addin%20%28Chart%29)

[![twinBASIC IDE Addin (Chart)](screenshots/sample11-small.png)](screenshots/sample11-full.png)

- **Project type:** Standard DLL
- **What it shows:** A line chart in a tool window, which an **AddinTimer** updates every half second with random numbers
- **Additional documentation:** the [tbIDE reference](https://docs.twinbasic.com/tB/Packages/tbIDE/)

### [12. twinBASIC IDE Addin (Monaco)](https://github.com/twinbasic/samples/tree/main/Sample%2012.%20%20%20%20twinBASIC%20IDE%20Addin%20%28Monaco%29)

[![twinBASIC IDE Addin (Monaco)](screenshots/sample12-small.png)](screenshots/sample12-full.png)

- **Project type:** Standard DLL
- **What it shows:** A Monaco editor in a tool window. Each change prints the text to the DEBUG CONSOLE
- **Additional documentation:** the [tbIDE reference](https://docs.twinbasic.com/tB/Packages/tbIDE/)

### [13. twinBASIC IDE Addin (ListView)](https://github.com/twinbasic/samples/tree/main/Sample%2013.%20%20%20%20twinBASIC%20IDE%20Addin%20%28ListView%29)

[![twinBASIC IDE Addin (ListView)](screenshots/sample13-small.png)](screenshots/sample13-full.png)

- **Project type:** Standard DLL
- **What it shows:** A list in a tool window, with rows of HTML, icons from a style sheet in the project, and a text box in one row. Clicks and key presses reach twinBASIC as events
- **Additional documentation:** the [tbIDE reference](https://docs.twinbasic.com/tB/Packages/tbIDE/)

### [14. twinBASIC IDE Addin (VirtualListView)](https://github.com/twinbasic/samples/tree/main/Sample%2014.%20%20%20%20twinBASIC%20IDE%20Addin%20%28VirtualListView%29)

[![twinBASIC IDE Addin (VirtualListView)](screenshots/sample14-small.png)](screenshots/sample14-full.png)

- **Project type:** Standard DLL
- **What it shows:** A list of 5 million rows in a tool window, which asks twinBASIC for the HTML of a row only when it needs the row
- **Additional documentation:** the [tbIDE reference](https://docs.twinbasic.com/tB/Packages/tbIDE/)

### [15. twinBASIC IDE Addin (GlobalSearch)](https://github.com/twinbasic/samples/tree/main/Sample%2015.%20%20%20%20twinBASIC%20IDE%20Addin%20%28GlobalSearch%29)

[![twinBASIC IDE Addin (GlobalSearch)](screenshots/sample15-small.png)](screenshots/sample15-full.png)

- **Project type:** Standard DLL
- **What it shows:** The project of the [Global Search](https://docs.twinbasic.com/tB/IDE/AddIns/GlobalSearch) add-in that ships with the IDE: a search of the project’s files in a tool window, where a click opens a match
- **Additional documentation:** the [tbIDE reference](https://docs.twinbasic.com/tB/Packages/tbIDE/)

### [16. twinBASIC IDE Addin (TODO Widgets demo)](https://github.com/twinbasic/samples/tree/main/Sample%2016.%20%20%20%20twinBASIC%20IDE%20Addin%20%28TODO%20Widgets%20demo%29)

[![twinBASIC IDE Addin (TODO Widgets demo)](screenshots/sample16-small.png)](screenshots/sample16-full.png)

- **Project type:** Standard DLL
- **What it shows:** Two toolbar buttons that add a TODO note as a widget inside the code editor and list the notes in a tool window. The notes are saved in the project

### [17. Static Library Example (SQLITE3)](https://github.com/twinbasic/samples/tree/main/Sample%2017.%20%20%20%20Static%20Library%20Example%20%28SQLITE3%29)

[![Static Library Example (SQLITE3)](screenshots/sample17-small.png)](screenshots/sample17-full.png)

- **Project type:** Standard EXE
- **What it shows:** Links SQLite into the EXE from `.obj` files, so that the EXE needs no DLL. It makes a database in memory, adds three rows and shows each in a message box
- **Additional documentation:** [Static Linking](https://docs.twinbasic.com/Features/Advanced/Static-Linking)

### [18. Static Library Example (libdeflate)](https://github.com/twinbasic/samples/tree/main/Sample%2018.%20%20%20%20Static%20Library%20Example%20%28libdeflate%29)

[![Static Library Example (libdeflate)](screenshots/sample18-small.png)](screenshots/sample18-full.png)

- **Project type:** Standard EXE
- **What it shows:** Links libdeflate into the EXE from `.a` files in the same way. It compresses a string and expands it again, and prints the bytes to the DEBUG CONSOLE
- **Additional documentation:** [Static Linking](https://docs.twinbasic.com/Features/Advanced/Static-Linking)

### [19. MDI Forms](https://github.com/twinbasic/samples/tree/main/Sample%2019.%20%20%20%20MDI%20Forms)

[![MDI Forms](screenshots/sample19-small.png)](screenshots/sample19-full.png)

- **Project type:** Standard EXE
- **What it shows:** An MDI form with red and blue child forms. Its **File** menu adds a child, and its **Window** menu arranges and lists them

### [20. TreeView + ListView + ImageList](https://github.com/twinbasic/samples/tree/main/Sample%2020.%20%20%20%20TreeView%20%2B%20ListView%20%2B%20ImageList)

[![TreeView + ListView + ImageList](screenshots/sample20-small.png)](screenshots/sample20-full.png)

- **Project type:** Standard EXE
- **What it shows:** A form of buttons that fill and clear a TreeView and a ListView, change their icons from an ImageList and switch the ListView’s views. Uses the WinNativeCommonCtls package

### [21. Windows Service Simple Example](https://github.com/twinbasic/samples/tree/main/Sample%2021.%20%20%20%20Windows%20Service%20Simple%20Example)

[![Windows Service Simple Example](screenshots/sample21-small.png)](screenshots/sample21-full.png)

- **Project type:** Standard EXE
- **What it shows:** A Windows service that runs for 15 seconds, in an EXE that installs itself. Uses the WinServicesLib package

### [22. Windows Service Complex Example (inc Event Logging and IPC)](https://github.com/twinbasic/samples/tree/main/Sample%2022.%20%20%20%20Windows%20Service%20Complex%20Example%20%28inc%20Event%20Logging%20and%20IPC%29)

[![Windows Service Complex Example (inc Event Logging and IPC)](screenshots/sample22-small.png)](screenshots/sample22-full.png)

- **Project type:** Standard EXE
- **What it shows:** Two services in one process, which write to the event log and answer requests over named pipes, and a form that installs, starts, stops and queries them. Uses the WinServicesLib, WinEventLogLib and WinNamedPipesLib packages

### [23. OOP Inheritance Example (Animals)](https://github.com/twinbasic/samples/tree/main/Sample%2023.%20%20%20%20OOP%20Inheritance%20Example%20%28Animals%29)

![OOP Inheritance Example (Animals)](screenshots/sample23.png)

- **Project type:** Standard EXE
- **What it shows:** A small class hierarchy that prints to the DEBUG CONSOLE, with **Inherits**, **Protected**, **Overridable**, **Overrides** and an inherited event
- **Additional documentation:** [Inheritance](https://docs.twinbasic.com/Features/Language/Inheritance)

### [24. twinBASIC IDE Addin (Designer Hex Editor)](https://github.com/twinbasic/samples/tree/main/Sample%2024.%20%20%20%20twinBASIC%20IDE%20Addin%20%28Designer%20Hex%20Editor%29)

[![twinBASIC IDE Addin (Designer Hex Editor)](screenshots/sample24-small.png)](screenshots/sample24-full.png)

- **Project type:** Standard DLL
- **What it shows:** The project of the [Hex Editor](https://docs.twinbasic.com/tB/IDE/AddIns/HexEditor) add-in that ships with the IDE: an editor of a file’s bytes in a tab of its own, used for `.bin` and `.dat` files and offered for every other file
- **Additional documentation:** the [tbIDE reference](https://docs.twinbasic.com/tB/Packages/tbIDE/)

### [25. twinBASIC IDE Addin (Designer ICO Editor)](https://github.com/twinbasic/samples/tree/main/Sample%2025.%20%20%20%20twinBASIC%20IDE%20Addin%20%28Designer%20ICO%20Editor%29)

[![twinBASIC IDE Addin (Designer ICO Editor)](screenshots/sample25-small.png)](screenshots/sample25-full.png)

- **Project type:** Standard DLL
- **What it shows:** The project of the [ICO Designer](https://docs.twinbasic.com/tB/IDE/AddIns/IcoEditor) add-in that ships with the IDE: an editor of `.ico` files, with its drawing tools in the TOOLBOX
- **Additional documentation:** the [tbIDE reference](https://docs.twinbasic.com/tB/Packages/tbIDE/)

### [26. twinBASIC IDE Addin (Designer Diff Compare)](https://github.com/twinbasic/samples/tree/main/Sample%2026.%20%20%20%20twinBASIC%20IDE%20Addin%20%28Designer%20Diff%20Compare%29)

[![twinBASIC IDE Addin (Designer Diff Compare)](screenshots/sample26-small.png)](screenshots/sample26-full.png)

- **Project type:** Standard DLL
- **What it shows:** The project of the [Diff Compare](https://docs.twinbasic.com/tB/IDE/AddIns/DiffCompare) add-in that ships with the IDE: commands in the Project Explorer’s menu that compare two files side by side, in one IDE or across two
- **Additional documentation:** the [tbIDE reference](https://docs.twinbasic.com/tB/Packages/tbIDE/)

### [27. twinBASIC IDE Addin (Designer Data Explorer)](https://github.com/twinbasic/samples/tree/main/Sample%2027.%20%20%20%20twinBASIC%20IDE%20Addin%20%28Designer%20Data%20Explorer%29)

[![twinBASIC IDE Addin (Designer Data Explorer)](screenshots/sample27-small.png)](screenshots/sample27-full.png)

- **Project type:** Standard DLL
- **What it shows:** The project of the [Data Explorer](https://docs.twinbasic.com/tB/IDE/AddIns/DataExplorer) add-in that ships with the IDE: a read-only view of a database in the IDE’s datasheet grid, kept in a `.tbdata` file. References ADO 6.0
- **Additional documentation:** the [tbIDE reference](https://docs.twinbasic.com/tB/Packages/tbIDE/)

Samples 10 to 16 and 24 to 27 use the [tbIDE](https://docs.twinbasic.com/tB/Packages/tbIDE/) package, and its reference uses Samples 10 to 15 and 24 to 27 as its examples.
