var defaults = require.local("ui2/defaults.jsx");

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

function controlsgroup(parent) {
    var target = parent || this.container;
    var controlsGroup = target.add("group", undefined, { name: "Group" + this.groups.length });
    controlsGroup.orientation = "row";
    controlsGroup.alignChildren = ["left", "center"];
    controlsGroup.spacing = 10;
    controlsGroup.margins = 0;
    this.groups.push(controlsGroup);
    return controlsGroup;
};

function namedgroup(name){
    var namedGroup = this.container.add("panel", undefined, name);
    namedGroup.orientation = "column";
    namedGroup.alignChildren = ["left", "top"];
    namedGroup.spacing = 10;
    namedGroup.margins = 0;
    namedGroup.text = name;
    return namedGroup;
}

function label(text, parent) {
    var group = parent || this.groups.lastItem();
    var _n = (typeof group["label"] != "undefined") ? "control" : "label";
    var label = group.add("statictext", undefined, undefined, { name: _n, multiline: true });
    label.text = text;
    label.preferredSize.width = defaults.labelWidth;
    label.preferredSize.height = defaults.lineHeight
    label.justify = "center";
    label.alignment = ["left", "center"];
    return label;
};

function singleET(text, parent) {
    var group = parent || this.groups.lastItem();
    var control = group.add('edittext {properties: {name: "control", multiline: false}}');
    control.text = text;
    control.preferredSize.width = defaults.controlWidth;
    control.preferredSize.height = defaults.lineHeight;
    control.alignment = ["left", "fill"];
    return control;
};

function multiET(text, parent) {
    var group = parent || this.groups.lastItem();
    var control = group.add('edittext {properties: {name: "control", multiline: true}}');
    control.text = text;
    control.preferredSize.width = defaults.controlWidth;
    control.preferredSize.height = defaults.lineHeight * text.lines().length;
    control.alignment = ["left", "fill"];
    return control;
};

function controls(type, lbl, txt, pnt){
    var state = this.groups.length;
    var grp = groupByText(pnt);
    if(grp == null){
        if(typeof pnt == "undefined"){
            grp = controlsgroup()
        }else{
            var h = namedgroup(pnt);
            grp = controlsgroup(h);
        }
    }
    switch(type){
        case "singleline":
            label(lbl, grp);
            singleET(txt, grp);
            break;
        case "multiline":
            label(lbl, grp);
            multiET(txt, grp);
            break;
    }
    if(grp.label instanceof StaticText && grp.control instanceof EditText && this.groups.length > state){
        return true
    }else{
        return false
    }
}

function groupByText(name){
    if(typeof name == "undefined"){
        return null
    }
    var texts = this.groups.get("text");
    var index = texts.lastIndexOf(name);
    if(index == -1){
        return null
    }else{
        return this.groups[index]
    }
}



module.exports.dialog = dialog;
module.exports.controls = controls;