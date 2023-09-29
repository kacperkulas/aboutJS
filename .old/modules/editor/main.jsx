var _utils = aboutJS.require("editor/utils.jsx");
var _selection = aboutJS.require("selection");
//new aboutJS.Enum("EMPTY_STRATEGY");

module.exports.utils = _utils;
module.exports.selection = _selection;

function _run() {
    if(exports.selection.items.length == 0){
        return $.writeln("No items selected.");
    }
    var selected = [];
    var strategies = [];
    exports.selection.items.forEach(function(e,i){
        var emptyStrategy = exports.utils.getStrategy(null);
        if(exports.utils.getStrategy(e)===emptyStrategy){
            return
        }else{
            selected.push(e);
            strategies.push(exports.utils.getStrategy(e));
            return
        }
    })
    var uiOutput = exports.utils.showUI(selected);
    [selected].flatten().forEach(function (e, i) {
        var content = exports.utils.getUIOutput(uiOutput[i], strategies[i]);
        //$.writeln(content);
        exports.utils.setContent(e, content, strategies[i]);
        //app.doScript(_executeSetter, ScriptLanguage.JAVASCRIPT, [e,content, strategies[i]], UndoModes.ENTIRE_SCRIPT, "Edycja Obiektu")
        //editorUtils.historyWrite(e, previousContents[i], content);
    });
}

module.exports.run = _run;