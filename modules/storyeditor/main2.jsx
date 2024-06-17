function StoryEditor() { }
StoryEditor.isValid = false;
StoryEditor.reference = null;
StoryEditor.activeStory = null;
StoryEditor.window = require.local("storyeditor/window.jsx");
StoryEditor.listeners = []
StoryEditor.handlers = new Object.EMPTY("event handlers");
StoryEditor.handlers.selectionChanged = function ()
StoryEditor.composers = Object.EMPTY("string composers");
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




StoryEditor.start = function () {
    StoryEditor.listeners.push(app.addEventListener(Event.AFTER_SELECTION_CHANGED, selectionChanged, false));
    if(StoryEditor.listeners.length > 0){ 
        return true
    }else{
        return $.writeln("StoryEditor could not be started.")
    }

}

StoryEditor.update = function () {

    if (app.selection.length == 0) {
        switch (true) {
            case (StoryEditor.window.changesPending == true):
                //commit, clear ui, clear module
                StoryEditor.commitChanges();
                StoryEditor.window.clearInput();
                StoryEditor.window.clearText();
                StoryEditor.reference = null;
                StoryEditor.activeStory = null;
                break;

            case (StoryEditor.window.changesPending == false):
                break;
        }
    }else{
        switch (true) {
            case (StoryEditor.window.changesPending == false && StoryEditor.activeStory == null):
                //commit, clear ui, clear module
                StoryEditor.reference = getTextFrames(app.selection)[0];
                StoryEditor.activeStory = StoryEditor.reference.parentStory;
                StoryEditor.window.setText(StoryEditor.selectedComposer(StoryEditor.activeStory.contents));
                var name = "Wątek " + StoryEditor.activeStory.id + " Obiekt: " + (StoryEditor.reference.name || StoryEditor.reference.constructor.name)+ " " + StoryEditor.reference.id;
                StoryEditor.window.setName(name)
                return StoryEditor.window.window.show();

            case (StoryEditor.window.changesPending == false && StoryEditor.activeStory != null && StoryEditor.reference != getTextFrames(app.selection)[0]):
                break;
        }
    }
}


StoryEditor.commitChanges = function () {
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

