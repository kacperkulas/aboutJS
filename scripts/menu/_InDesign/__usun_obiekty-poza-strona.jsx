//@targetengine "aboutJS"
function removeOOB(){
    app.activeDocument.pageItems.everyItem().getElements().whose(function(e){if(e.parentPage == null){return true}return false}).forEach(function(e){e.remove()});
};

app.doScript(removeOOB, ScriptLanguage.JAVASCRIPT, undefined, UndoModes.FAST_ENTIRE_SCRIPT, "aboutJS: Usuń spoza strony");