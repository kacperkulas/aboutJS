var Symbol = {
    ANCHORPOINT: "⚓"
}

$.global.storyeditor = module.exports;
module.exports.listeners = [];
module.exports.activeStory = null;
module.exports.target = null;
module.exports.stringModifier //composer
module.exports.window = (function () {
    // PALETTE
    // =======
    var palette = new Window("palette", undefined, undefined, { independent: true, resizeable: true });
    palette.text = "aboutJS Edytor Tekstów";
    palette.preferredSize.width = 500;
    palette.preferredSize.height = 200;
    palette.orientation = "column";
    palette.alignChildren = ["fill", "top"];
    palette.spacing = 10;
    palette.margins = 16;
    // PANEL1
    // ======
    var panel1 = palette.add("panel", undefined, undefined, { name: "panel1" });
    panel1.text = "piname";
    panel1.orientation = "row";
    panel1.alignChildren = ["fill", "center"];
    panel1.spacing = 10;
    panel1.margins = 10;

    var input = panel1.add('edittext {properties: {name: "input", multiline: true, scrollable: true}}');
    input.text = "aboutJS Story Editor v1.0";
    input.enabled = false;
    input.preferredSize.width = 400;
    input.preferredSize.height = 150;
    input.alignment = ["center", "fill"];
    input.addEventListener("keydown", function k(key){keypress(key)} )
    palette.addEventListener("blur", function(){
        updateItem();
        clearModule();
        app.selection = NothingEnum.NOTHING;
        clearUI();
    });
    palette.addEventListener("close", function(){
        storyeditor.window = null;
        unregister();
        require.drop("storyeditor/main.jsx");
    })

    return palette
}());

module.exports.input = this.window.panel1.input;
module.exports.name = this.window.panel1.text;


module.exports.show = function show() {
    this.window.show();
    this.window.bringToFront();
    return
};

function keypress(key){
    switch(true){
        case key.name == "Enter":
            if(ScriptUI.environment.keyboardState.ctrlKey){
                updateItem();
                return
            }
            if(ScriptUI.environment.keyboardState.shiftKey){
                input.text+="\n"
                return
            }
            input.text+="\r";
            return
        case key.name == "Escape":
            if(input.text == storyeditor.activeStory.contents){
                app.selection = NothingEnum.NOTHING;
            }else{
                updateUI();
            }
            return
    }
}

function clearUI() {
    if (storyeditor.activeStory != null) { return };
    storyeditor.name = "Brak zaznaczenia"
    storyeditor.input.enabled = false;
    storyeditor.input.text = "";
}
function updateUI() {
    storyeditor.name = (storyeditor.target.name || storyeditor.target.constructor.name + " " + storyeditor.target.id)
    storyeditor.input.enabled = true;
    storyeditor.input.text = new String(storyeditor.activeStory.contents).replace(/\uFFFC/gmi, Symbol.ANCHORPOINT);
    storyeditor.input.selection = storyeditor.input.text.charAt(storyeditor.target.characters[0].index);
}
function updateModule() {
    var frames = textframes(app.selection);
    module.exports.activeStory = frames[0].parentStory;
    module.exports.target = frames[0];
}
function clearModule() {
    storyeditor.activeStory = null;
    storyeditor.target = null;
}


function updateItem(modifier) {
    var changes = new String(storyeditor.input.text);
    if (typeof modifier == "function") {
        changes = modifier(changes);
    }

    $.global.storyeditor.activeStory.contents = changes;
}

function register() {
    selectionChanged.eventType = Event.AFTER_SELECTION_CHANGED;
    propertyChanged.eventType = Event.AFTER_SELECTION_ATTRIBUTE_CHANGED;
    module.exports.listeners.push(app.addEventListener(selectionChanged.eventType, selectionChanged, false))
    module.exports.listeners.push(app.addEventListener(propertyChanged.eventType, propertyChanged, false))
}

function unregister() {
    module.exports.listeners.forEach(function (handler) {
        app.removeEventListener(handler.eventType, handler);
    })
}

function selectionChanged() {
    var tframes = textframes(app.selection);
    if (tframes[0] == undefined) {
        updateItem();
        clearUI();
        clearModule();
    }else{
        updateModule();
        updateUI();
        $.global.storyeditor.show()
    }
}

function textframes(group) {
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













