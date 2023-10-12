function dialog(){
    this.window = new Window("dialog", "aboutJS PageItem Editor");
    this.window.orientation = "column";
    this.window.alignChildren = ["left", "top"];
    this.window.spacing = 10;
    this.window.margins = 10;
    this.container = this.window.add("panel", undefined, undefined, { name: "container" });
    this.container.orientation = "column";
    this.container.alignChildren = ["left", "top"];
    this.container.spacing = 10;
    this.container.margins = 10;

    this.ready = true;
}   

function group() {
    var controlsGroup = this.container.add("group", undefined, { name: "Group" + this.container.children.length });
    controlsGroup.orientation = "row";
    controlsGroup.alignChildren = ["left", "center"];
    controlsGroup.spacing = 10;
    controlsGroup.margins = 0;
};

function label(text, height) {
    var group = this.container.children[this.container.children.length-1];
    var _n = (typeof group["label"] != "undefined") ? "control" : "label";
    var label = group.add("statictext", undefined, undefined, { name: _n, multiline: true });
    label.text = text;
    label.preferredSize.width = 70;
    label.preferredSize.height = height || 30;
    label.justify = "center";
    label.alignment = ["left", "fill"];
    return label;
};

function singleET(text) {
    var group = this.container.children[this.container.children.length-1];
    var control = group.add('edittext {properties: {name: "control", multiline: false}}');
    control.text = text;
    control.preferredSize.width = 250
    control.preferredSize.height = 30;
    control.alignment = ["left", "fill"];
    return control;
};

function multiET(text) {
    var group = this.container.children[this.container.children.length-1];
    var control = group.add('edittext {properties: {name: "control", multiline: true}}');
    control.text = text;
    control.preferredSize.width = 250
    control.preferredSize.height = 30 * text.lines().length;
    control.alignment = ["left", "fill"];
    return control;
};

function controls(type, lbl, text){
    var target = this;
    group.call(target);
    label.call(target, lbl);
    switch(type){
        case "singleline":
        case "single":
        case "sl":
            singleET.call(target, text);
            break;
        case "multiline":
        case "multi":
        case "ml":
            multiET.call(target, text);
            break;
    }

}

module.exports.dialog = dialog;
module.exports.controls = controls;