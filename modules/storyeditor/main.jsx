var Symbol = {
    ANCHORPOINT: "⚓"
}
var selection = require("selection");
var _callbacks = function () {
    var list = [

    ];

    var _this = this;
    list.forEach(function (cb) {
        cb.call(_this);
    })
}
var _charToSelect = 0;

$.global.storyeditor = module.exports;
module.exports.listeners = [];
module.exports.activeStory = null;
module.exports.target = null;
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

    var edittext1 = panel1.add('edittext {properties: {name: "edittext1", multiline: true, scrollable: true}}');
    edittext1.text = "EditText";
    edittext1.preferredSize.width = 400;
    edittext1.preferredSize.height = 150;
    edittext1.alignment = ["center", "fill"];

    _callbacks.call(this);

    return palette
}());
module.exports.input = this.window.panel1.edittext1;
module.exports.name = this.window.panel1.text;


module.exports.show = function show() {
    this.window.show();
    this.window.bringToFront();
    return
};

function updateUI() {
    if (storyeditor.activeStory == null) {
        storyeditor.name = "Brak zaznaczenia"
        storyeditor.input.enabled = false;
        storyeditor.input.text = "";
    } else {
        storyeditor.name = (storyeditor.target.name || storyeditor.target.constructor.name + " " + storyeditor.target.id)
        storyeditor.input.enabled = true;
        storyeditor.input.text = new String(storyeditor.activeStory.contents).replace(/\uFFFC/gmi, Symbol.ANCHORPOINT);
        storyeditor.input.selection = storyeditor.input.text.charAt(storyeditor.target.characters[0].index);
    }
}

function updateItem() {

}

function register() {
    selectionChanged.eventType = Event.AFTER_SELECTION_CHANGED;
    propertyChanged.eventType = Event.AFTER_SELECTION_ATTRIBUTE_CHANGED;
    module.exports.listeners.push(pp.addEventListener(selectionChanged.eventType, selectionChanged, false))
    module.exports.listeners.push(app.addEventListener(propertyChanged.eventType, propertyChanged, false))
}

function unregister() {
    module.exports.listeners.forEach(function(handler){
        app.removeEventListener(handler.eventType, handler);
    })
}