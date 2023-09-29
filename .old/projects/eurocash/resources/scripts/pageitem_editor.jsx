//@targetengine "aboutJS"
function script(){
    var editor = aboutJS.require("editor");
    editor.run();
    return;
}

app.doScript(script, ScriptLanguage.JAVASCRIPT, undefined, UndoModes.ENTIRE_SCRIPT, "Edycja Obiektu");