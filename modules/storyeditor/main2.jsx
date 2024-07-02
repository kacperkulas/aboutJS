function StoryEditor() { }
StoryEditor.isValid = false;
StoryEditor.reference = null;
StoryEditor.activeStory = null;
StoryEditor.window = require.local("storyeditor/window.jsx");
StoryEditor.window.window.show()
StoryEditor.listeners = []
StoryEditor.handlers = new Object.EMPTY("event handlers");
StoryEditor.composers = new Object.EMPTY("string composers");
StoryEditor.composers.default = function defaultComposer() {
    var args = Array.prototype.slice.call(arguments);
    var data = args[0];
    var separator = args[1] || "\r" //default paragraphs separator
    if (typeof args[1] == "boolean") { separator = "\r" };
    if (data instanceof Array) { data = args[0].join(separator) };
    var replacements = require.local("storyeditor/repl/default.json");
    var result = data;
    for (var r in replacements) {
        if (typeof replacements[r] == "function" || replacements[r] == "") { continue }
        if (args[1] == -1) {
            result = result.replace(RegExp(r, "gmi"), replacements[r]);
        }
    }
    return result
}
StoryEditor.selectedComposer = StoryEditor.composers.default;





StoryEditor.update = function update() {

    if (app.selection.length = 0) {
       switch(true){
        case ((!!StoryEditor.activeStory == true) && StoryEditor.window.hasChanges == true):
            _set();
            _clear()
            break;
        case ((!!StoryEditor.activeStory == true) && StoryEditor.window.hasChanges == false):
            _clear()
            break;
        case (!!StoryEditor.activeStory == false):
            break;
       }
       return StoryEditor.window.window.hide()
    }

    if (app.selection.length > 0) {
        if(getTextFrames(app.selection).length == 0){
            return
        }

       switch(true){
        case ((!!StoryEditor.activeStory == true) && StoryEditor.window.hasChanges == true):
            _set();
            _clear();
            _get();
            break;
        case ((!!StoryEditor.activeStory == true) && StoryEditor.window.hasChanges == false):
            _clear();
            _get();
            break;
        case (!!StoryEditor.activeStory == false):
            _get();
            break;
       }
       return StoryEditor.window.window.show();
    }
    
}


StoryEditor.commitChanges = function  commit() {
    try {
        var changes = getUserInput();
        StoryEditor.activeStory.contents = changes;
        return true
    } catch (err) {
        return false
    }
};

StoryEditor.reset = function () { };

function getUserInput() {
    var text = StoryEditor.window.window.itempanel.input.text;
    var changedText = StoryEditor.selectedComposer(text);
    return "" + changedText;
}

function getTextFrames(group) {
    function tmap(item) {
        if (item instanceof TextFrame) { return item } else { return null }
    }
    return group.map(function (element) {
        if (typeof element.allPageItems != "undefined" && element.allPageItems.length > 0) {
            return element.allPageItems.map(tmap).nonEmpty().unique();
        } else {
            return tmap(element);
        }
    }).flatten();
}
function _clear() {
    StoryEditor.window.window.itempanel.input.text = "";
    StoryEditor.window.window.itempanel.text = "brak zaznaczenia";

    StoryEditor.reference = null;
    StoryEditor.activeStory = null;
};

function _set() {
    StoryEditor.commitChanges();
    _clear();
};


function _get() {
    StoryEditor.reference = getTextFrames(app.selection)[0];
    StoryEditor.activeStory = StoryEditor.reference.parentStory;
    StoryEditor.window.setText(StoryEditor.selectedComposer(StoryEditor.activeStory.contents));
    var name = "W\u0105tek " + StoryEditor.activeStory.id + " Obiekt: " + (StoryEditor.reference.name || StoryEditor.reference.constructor.name) + " " + StoryEditor.reference.id;
    StoryEditor.window.setName(name)
    return StoryEditor.window.window.show();
}



StoryEditor.start = function start() {
    StoryEditor.listeners.push(app.addEventListener(Event.AFTER_SELECTION_CHANGED, StoryEditor.update, false));
    if (StoryEditor.listeners.length > 0) {
        StoryEditor.isValid = true;
        return true
    } else {
        return $.writeln("StoryEditor could not be started.")
    }

}
//===========
module.exports = StoryEditor;
