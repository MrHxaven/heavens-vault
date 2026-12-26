' Opens the viewer's window without a black console. Double-click me, or use the desktop icon.
Set files = CreateObject("Scripting.FileSystemObject")
Set shell = CreateObject("WScript.Shell")
shell.CurrentDirectory = files.GetParentFolderName(WScript.ScriptFullName)
deno = shell.ExpandEnvironmentStrings("%LOCALAPPDATA%\Microsoft\WinGet\Packages\DenoLand.Deno_Microsoft.Winget.Source_8wekyb3d8bbwe\deno.exe")
If Not files.FileExists(deno) Then deno = "deno"
shell.Run """" & deno & """ run -A app.js", 0, False
