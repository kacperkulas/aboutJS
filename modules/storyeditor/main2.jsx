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

}

StoryEditor.update = function () {

    if (app.selection.length == 0) {
        switch (true) {
            case (StoryEditor.activeStory instanceof Story == true && StoryEditor.window.changesPending == true):
            //commit, clear ui, clear module
        }
    }
}


StoryEditor.commitChanges = function(){
    var changes = q
};

StoryEditor.reset = function(){};

function getUserInput(){
    var text = StoryEditor.window.window.itempanel.input.text;
    var changedText = StoryEditor.selectedComposer(text);
    return "" + changedText;
}

function get
