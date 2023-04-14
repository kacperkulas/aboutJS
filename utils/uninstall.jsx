File("C:\\Users\\Kulas\\Documents\\AboutScript" + "/AboutScript.txt").remove();
$.writeln("Removed local config."); //DEBUG

File("G:\\adobe\\Adobe InDesign 2023\\Scripts\\startup scripts" + "/AboutScript.jsx").remove();
$.writeln("Removed startup script."); //DEBUG

Folder("C:\\Users\\Kulas\\Documents\\AboutScript").remove();
$.writeln("Removed local folder."); //DEBUG

$.writeln("AboutScript removed.");