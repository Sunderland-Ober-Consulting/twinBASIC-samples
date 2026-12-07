# Hosting the control in Access

The control is an ActiveX control, so any program that hosts ActiveX controls can use it. This
is how to host it on an Access form and drive it from VBA.

## Build and register the control

1. Open the sample in twinBASIC: **New / Open Project > Samples > ActiveX Control WebView2 +
   Monaco**, then **Continue**.
2. In the toolbar's build box, choose the platform of your Office: **win64** for 64-bit Access,
   **win32** for 32-bit. **File > Account > About Access** says which you have.
3. Save the project, then choose **Build**. The build registers the control for the current
   user. **Clean** removes the registration again.

The control needs the WebView2 Runtime.

## Put the control on a form

1. In Access, choose **Create > Form Design**.
2. On the **Form Design** tab, open the gallery of controls and choose **ActiveX Controls...**,
   then choose the sample's control (its ProgID is `NewProject.myMonacoControl`).
3. Make the control large enough for an editor, and in the Property Sheet's **Other** tab set
   its **Name** to `myMonacoControl1`.
4. Add a command button named `cmdRead`.

## The code

Choose **View Code** and paste this into the form's module:

```vb
Option Compare Database
Option Explicit

' Fires once the Monaco editor inside the control has loaded.
Private Sub myMonacoControl1_MonacoReady()
    myMonacoControl1.Object.SetMonacoData "sql", "SELECT * FROM customers"
End Sub

' Fires on every change to the editor's text.
Private Sub myMonacoControl1_MonacoContentChanged()
    Debug.Print "changed: "; myMonacoControl1.Object.GetMonacoData()
End Sub

Private Sub cmdRead_Click()
    MsgBox myMonacoControl1.Object.GetMonacoData()
End Sub
```

The methods are called through the control's `Object` property. Call them only after
`MonacoReady` has fired: until then the editor does not exist.

Open the form in Form view. The editor shows `SELECT * FROM customers`; each change prints a
line to the Immediate window (Ctrl+G in the VBA editor); **cmdRead** shows the current text.
