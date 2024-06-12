var Symbol = {
    ANCHORPOINT: "⚓"
}

var storyeditor = new Object.EMPTY("StoryEditor")
storyeditor.listeners = [];
storyeditor.activeStory = null;
storyeditor.currentItem = undefined;
storyeditor.stringModifier = "" //composer

d


storyeditor.input = storyeditor.window.itempanel.input;
storyeditor.name = storyeditor.window.itempanel.text;


storyeditor.show = function show() {
    return $.global.storyeditor.window.show();
};

storyeditor.hide = function hide() {
    return  $.global.storyeditor.window.hide();
};
///////////////////////////////////////////////////////////////////////INTERNALS///////////////////////////////////////
var _previousSelection =[];

function keypress(key) {
    switch (true) {
        case key.name == "Enter":
            if (ScriptUI.environment.keyboardState.ctrlKey) {
                updateItem();
                return
            }
            if (ScriptUI.environment.keyboardState.shiftKey) {
                input.text += "\n"
                return
            }
            input.text += "\r";
            return
        case key.name == "Escape":
            if (input.text == storyeditor.activeStory.contents) {
                app.selection = NothingEnum.NOTHING;
            } else {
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
    storyeditor.name = ($.global.storyeditor.currentItem.name || $.global.storyeditor.currentItem.constructor.name + " " + $.global.storyeditor.currentItem.id)
    storyeditor.input.enabled = true;
    storyeditor.input.text = String($.global.storyeditor.activeStory.contents).replace(/\uFFFC/gmi, Symbol.ANCHORPOINT);
    storyeditor.input.selection = $.global.storyeditor.input.text.charAt($.global.storyeditor.currentItem.characters[0].index);
}
function updateModule() {
    var frames = textframes(app.selection);
    storyeditor.activeStory = frames[0].parentStory;
    storyeditor.currentItem = frames[0];
}
function clearModule() {
    storyeditor.activeStory = null;
    storyeditor.currentItem = undefined;
}


function updateItem(modifier) {
    var changes = new String($.global.storyeditor.input.text);
    if (typeof modifier == "function") {
        changes = modifier(changes);
    }

    $.global.storyeditor.activeStory.contents = changes;
}


function selectionChanged() {
    var selectedTextFrame = textframes(app.selection).get("id")[0];
    var frameFromModule = $.global.storyeditor.currentItem;
    if(selectedTextFrame != frameFromModule){
        if(typeof selectedTextFrame == "number" && typeof frameFromModule == "undefined"){
            updateModule();
            updateUI();
            return $.global.storyeditor.show();
        }else if(typeof selectedTextFrame == "undefined" && typeof frameFromModule.id == "number"){
            updateItem();
            clearUI();
            clearModule();
            return $.global.storyeditor.hide()
        }else if(typeof selectedTextFrame == "number" && typeof frameFromModule.id == "number"){
            updateItem();
            clearModule();
            updateModule();
            updateUI();
            return $.global.storyeditor.show();
        }
        $.writeln(selectedTextFrame, "vs", frameFromModule.id); //DEBUG
        return
        
    }else{
        return
    }
}
selectionChanged.eventType = Event.AFTER_SELECTION_CHANGED;

function register() {
    //propertyChanged.eventType = Event.AFTER_SELECTION_ATTRIBUTE_CHANGED;
    storyeditor.listeners.push(app.addEventListener(Event.AFTER_SELECTION_CHANGED, selectionChanged, false))
   // module.exports.listeners.push(app.addEventListener(propertyChanged.eventType, propertyChanged, false))
}

function unregister() {
    module.exports.listeners.forEach(function (handler) {
        app.removeEventListener(handler.eventType, handler.handler);
    })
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


$.global.storyeditor = storyeditor;
module.exports = storyeditor;
register();
if(app.selection.length != 0){
    selectionChanged()
}else{
    clearUI()
}









