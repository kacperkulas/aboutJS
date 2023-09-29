
var constructors = new Object.EMPTY("UserInterface Element Constructors");
var ui = UserInterface;

constructors.dialog = function(){
    UserInterface.activeInstance.window = new Window("dialog", "aboutJS PageItem Editor");
    UserInterface.activeInstance.window.orientation = "column";
    UserInterface.activeInstance.window.alignChildren = ["left", "top"];
    UserInterface.activeInstance.window.spacing = 10;
    UserInterface.activeInstance.window.margins = 10;

    UserInterface.activeInstance.container = UserInterface.activeInstance.window.add("panel", undefined, undefined, { name: "container" });
    UserInterface.activeInstance.container.orientation = "column";
    UserInterface.activeInstance.container.alignChildren = ["left", "top"];
    UserInterface.activeInstance.container.spacing = 10;
    UserInterface.activeInstance.container.margins = 10;
}

constructors.group = function () {
    var controlsGroup = UserInterface.activeInstance.container.add("group", undefined, { name: "suiGroup" + UserInterface.activeInstance.groups.length });
    controlsGroup.orientation = "row";
    controlsGroup.alignChildren = ["left", "center"];
    controlsGroup.spacing = 10;
    controlsGroup.margins = 0;

    controlsGroup.index = UserInterface.activeInstance.groups.push(controlsGroup) - 1;
    return UserInterface.activeInstance.container['suiGroup' + controlsGroup.index];
};

constructors.label = function (text, height) {
    var group = UserInterface.activeInstance.groups.lastItem();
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
    var group = UserInterface.activeInstance.groups.lastItem();
    var control = group.add('edittext {properties: {name: "control", multiline: false}}');
    control.text = text;
    control.preferredSize.width = ui.defaults.control.width
    control.preferredSize.height = ui.defaults.lineHeight;
    control.alignment = ["left", "fill"];
    control.index = group.index;
    return control;
};

constructors.multiline = function (text) {
    var group = UserInterface.activeInstance.groups.lastItem();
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

