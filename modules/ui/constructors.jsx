
var constructors = new Object.EMPTY("UserInterface Element Constructors");
var uiobject = UserInterface.activeInstance;
var ui = UserInterface;

constructors.dialog = function(){
    uiobject = UserInterface.activeInstance;
    if(!(uiobject instanceof UserInterface)){
        throw TypeError("Function target is not an instance of UserInterface.");
    }
    uiobject.window = new Window("dialog", "aboutJS PageItem Editor");
    uiobject.window.orientation = "column";
    uiobject.window.alignChildren = ["left", "top"];
    uiobject.window.spacing = 10;
    uiobject.window.margins = 10;

    uiobject.container = uiobject.window.add("panel", undefined, undefined, { name: "container" });
    uiobject.container.orientation = "column";
    uiobject.container.alignChildren = ["left", "top"];
    uiobject.container.spacing = 10;
    uiobject.container.margins = 10;
}

constructors.group = function () {
    var controlsGroup = uiobject.container.add("group", undefined, { name: "suiGroup" + uiobject.groups.length });
    controlsGroup.orientation = "row";
    controlsGroup.alignChildren = ["left", "center"];
    controlsGroup.spacing = 10;
    controlsGroup.margins = 0;

    controlsGroup.index = uiobject.groups.push(controlsGroup) - 1;
    return uiobject.container['suiGroup' + controlsGroup.index];
};

constructors.label = function (text, height) {
    var group = uiobject.groups.lastItem();
    var _n = (typeof group["label"] != "undefined") ? "control" : "label";
    var label = group.add("statictext", undefined, undefined, { name: _n, multiline: true });
    label.text = text;
    label.preferredSize.width = 70;
    label.preferredSize.height = height || ui.defaults.lineHeight;
    label.justify = "center";
    label.index = group.index;
    return label;
};

constructors.singleline = function (text) {
    var group = uiobject.groups.lastItem();
    var control = group.add('edittext {properties: {name: "control", multiline: false}}');
    control.text = text;
    control.preferredSize.width = ui.defaults.control.width
    control.preferredSize.height = ui.defaults.lineHeight;
    control.alignment = ["left", "fill"];
    control.index = group.index;
    return control;
};

constructors.multiline = function (text) {
    var group = uiobject.groups.lastItem();
    var control = group.add('edittext {properties: {name: "control", multiline: true}}');
    control.text = text;
    control.preferredSize.width = ui.defaults.control.width
    control.preferredSize.height = ui.defaults.lineHeight * text.lines();
    control.alignment = ["left", "fill"];
    control.index = group.index;
    return control;
};

constructors.singlelineControls = 

module.exports = constructors;

