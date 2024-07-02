var defaults = require.local("ui2/defaults.jsx");

function dialog() {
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
    this.container.items = [];

    this.ready = true;
}

function group(parent) {
    var controlsGroup = parent.add("group", undefined, { name: "Group" + this.groups.length });
    controlsGroup.orientation = "row";
    controlsGroup.alignChildren = ["left", "center"];
    controlsGroup.spacing = 5;
    controlsGroup.margins = 5;
    this.groups.push(controlsGroup);
    // if(target == this.container){
    //     this.container.items.push(controlsGroup);
    // }
    return controlsGroup;
};

function namedgroup(name) {
    var namedGroup = this.container.add("panel", undefined, undefined, { name: "namedGroup" + this.container.items.length });
    namedGroup.orientation = "column";
    namedGroup.alignChildren = ["left", "fill"];
    namedGroup.spacing = 0;
    namedGroup.margins = 10;
    namedGroup.text = name;
    this.container.items.push(namedGroup);
    return namedGroup;
}

function label(text) {
    var group = this.groups.lastItem();
    var _n = (typeof group["label"] != "undefined") ? "control" : "label";
    var label = group.add("statictext", undefined, undefined, { name: _n, multiline: true });
    label.text = text;
    label.preferredSize.width = defaults.labelWidth;
    label.preferredSize.height = defaults.lineHeight
    label.justify = "center";
    label.alignment = ["fill", "center"];
    return label;
};

function singleET(text) {
    var group = this.groups.lastItem();
    var control = group.add('edittext {properties: {name: "control", multiline: false}}');
    control.text = text;
    control.preferredSize.width = defaults.controlWidth;
    control.preferredSize.height = defaults.lineHeight;
    control.alignment = ["left", "fill"];
    control.addEventListener("keydown", function(kbevent){
        if(kbevent.metaKey==true && kbevent.keyName == "Enter"){
            this.window.close();
        }
    })
    return control;
};

function multiET(text) {
    var group = this.groups.lastItem();
    var control = group.add('edittext {properties: {name: "control", multiline: true}}');
    control.text = text;
    control.preferredSize.width = defaults.controlWidth;
    control.preferredSize.height = defaults.lineHeight * (text.lines().length);
    control.alignment = ["left", "fill"];
    control.addEventListener("keydown", function(kbevent){
        if(kbevent.metaKey==true && kbevent.keyName == "Enter"){
            this.window.close();
        }
    })
    return control;
};

function customcontrols(func, data, pnt){
    if(!(func instanceof Function)){
        throw Error("TypeError: Custom UIComponent controls not an instance of Function.")
    }
    var _g, _n;
    if ((!!pnt) == true) {
        _n = getNamedGroup.call(this, pnt);
        if(_n==null){
            _n = namedgroup.call(this, pnt);
        }
        _g = group.call(this, _n);
    } else {
        _g = group.call(this, this.container);
    }

    return func.call(_g, data);
}

function controls(type, lbl, txt, pnt) {
    var _g, _n;
    if ((!!pnt) == true) {
        _n = getNamedGroup.call(this, pnt);
        if(_n==null){
            _n = namedgroup.call(this, pnt);
        }
        _g = group.call(this, _n);
    } else {
        _g = group.call(this, this.container);
    }
    switch (type) {
        case "singleline":
            label.call(this, lbl);
            singleET.call(this, txt);
            break;
        case "multiline":
            label.call(this, lbl);
            multiET.call(this, txt);
            break;
    }
}

function getNamedGroup(name) {
    if (typeof name == "undefined") {
        return null
    }
    var texts = this.container.items.get("text");
    var index = texts.lastIndexOf(name);
    if (index == -1) {
        return null
    } else {
        return this.container.items[index]
    }
}



module.exports.dialog = dialog;
module.exports.controls = controls;
module.exports.customcontrols = customcontrols;