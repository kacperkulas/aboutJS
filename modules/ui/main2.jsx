var UIControls = aboutJS.require("ui/uiControls.jsx");

var _date = function () {
    var D, Y, M, d, h, m, s, ms;
    D = new Date();
    Y = D.getFullYear();
    M = D.getMonth() + 1;
    d = D.getDate();
    h = D.getHours();
    m = D.getMinutes();
    s = D.getSeconds();
    ms = D.getMilliseconds();
    (s < 10) ? s = "0" + s.toString() : s = s;
    var result = [Y, M, d].join("/") + "\t" + [h, m, s].join(":") + "." + ms.toString();
    return result
};


function _group(target) {
    var controlsGroup = target.container.add("group", undefined, { name: "controlsGroup_" + target.suigroups.length });
    controlsGroup.orientation = "row";
    controlsGroup.alignChildren = ["left", "center"];
    controlsGroup.spacing = 10;
    controlsGroup.margins = 0;

    controlsGroup.index = target.suigroups.push(controlsGroup) - 1;
    return target.container['controlsGroup_' + controlsGroup.index];
};

function _label(text, dimensions, target) {
    var _n = (typeof target["label"] != "undefined") ? "control" : "label";
    var label = target.add("statictext", undefined, undefined, { name: _n, multiline: true });
    label.text = text;
    label.preferredSize.width = dimensions.width;
    label.preferredSize.height = dimensions.height;
    label.justify = "center";
    label.index = target.index;
    return target[_n];
}

function _singleline(text, dimensions, target) {
    var control = target.add('edittext {properties: {name: "control", multiline: false}}');
    control.text = text;
    control.preferredSize.width = dimensions.width;
    control.preferredSize.height = dimensions.height;
    control.alignment = ["left", "fill"];
    control.index = target.index;
    return target["control"];
};

function _multiline(text, dimensions, target) {
    var control = target.add('edittext {properties: {name: "control", multiline: true}}');
    control.text = text;
    control.preferredSize.width = dimensions.width;
    control.preferredSize.height = dimensions.height;
    control.alignment = ["left", "fill"];
    control.index = target.index;
    return target["control"];
};

function UserInterface() {
    if (UserInterface.activeInstance != null) {
        return UserInterface.activeInstance;
    }

    //this.currentIndex = 0;

    this.window = new Window("palette", "aboutJS PageItem Editor");
    this.window.orientation = "column";
    this.window.alignChildren = ["left", "top"];
    this.window.spacing = 10;
    this.window.margins = 10;

    this.container = this.window.add("panel", undefined, undefined, { name: "container" });
    this.container.orientation = "column";
    this.container.alignChildren = ["left", "top"];
    this.container.spacing = 10;
    this.container.margins = 10;

    this.suigroups = [];
    this.uicontrols = [];
    this.input = [];
    this.output = [];

    UserInterface.activeInstance = this;
}



UserInterface.activeInstance = null;
UserInterface.constructors = aboutJS.utils.emptyObject("UserInterface elements constructors");
UserInterface.constructors.group = function () {
    var controlsGroup = UserInterface.activeInstance.container.add("group", undefined, { name: "suiGroup" + UserInterface.activeInstance.suigroups.length });
    controlsGroup.orientation = "row";
    controlsGroup.alignChildren = ["left", "center"];
    controlsGroup.spacing = 10;
    controlsGroup.margins = 0;

    controlsGroup.index = UserInterface.activeInstance.suigroups.push(controlsGroup) - 1;
    return UserInterface.activeInstance.container['suiGroup' + controlsGroup.index];
};
UserInterface.constructors.label = function (text) {
    var group = UserInterface.activeInstance.suigroups.lastItem();
    var _n = (typeof group["label"] != "undefined") ? "control" : "label";
    var label = group.add("statictext", undefined, undefined, { name: _n, multiline: true });
    label.text = text;
    label.preferredSize.width = 70;
    label.preferredSize.height = UserInterface.defaults.lineHeight;
    label.justify = "center";
    label.index = group.index;
    return label;
};
UserInterface.constructors.singleline = function (text, width, height) {
    var group = UserInterface.activeInstance.suigroups.lastItem();
    var control = group.add('edittext {properties: {name: "control", multiline: false}}');
    control.text = text;
    control.preferredSize.width = (width || UserInterface.defaults.control.width)
    control.preferredSize.height = (height || UserInterface.defaults.lineHeight);
    control.alignment = ["left", "fill"];
    control.index = group.index;
    return control;
};
UserInterface.constructors.multiline = function (text, width, height) {
    var group = UserInterface.activeInstance.suigroups.lastItem();
    var control = group.add('edittext {properties: {name: "control", multiline: true}}');
    control.text = text;
    control.preferredSize.width = (width || UserInterface.defaults.control.width)
    control.preferredSize.height = (height || UserInterface.defaults.lineHeight * text.lines().length);
    control.alignment = ["left", "fill"];
    control.index = this.index;
    return control;
};

UserInterface.defaults = aboutJS.utils.emptyObject("UserInterface defaults");
UserInterface.defaults.get = function get(defaultsPath, arg) {
    var _value;
    if (typeof arg == "undefined" || arg == undefined || !!arg == false) {
        var _currentNode = UserInterface.defaults;
        var _path = defaultsPath.split(".");
        _path.forEach(function (e) {
            _currentNode = _currentNode[e];
            return;
        })
        if (typeof _currentNode == "function") {
            _value = _currentNode(arguments.callee);
        } else {
            _value = _currentNode;
        }
    } else {
        _value = arg;
    }
    return _value;
};

UserInterface.defaults.lineHeight = 30;
UserInterface.defaults.target = UserInterface.activeInstance;
UserInterface.defaults.window = aboutJS.utils.emptyObject("Window defaults");
UserInterface.defaults.window.width = 350;
UserInterface.defaults.window.height = 150;
UserInterface.defaults.window.name = "| aboutJS | PageItem Editor |";
UserInterface.defaults.window.margins = 10;
UserInterface.defaults.window.spacing = 10;
UserInterface.defaults.window.alignChildren = ["left", "top"];
UserInterface.defaults.window.orientation = "column";
UserInterface.defaults.window.type = "palette";

UserInterface.defaults.container = aboutJS.utils.emptyObject("Container defaults");
UserInterface.defaults.container.width = 350;
UserInterface.defaults.container.height = 150;
UserInterface.defaults.container.name = function containerName() {
    if (UserInterface.activeInstance != null) {
        return "Editing " + UserInterface.activeInstance.suigroups.length + " Items:"
    } else {
        return undefined
    }
};
UserInterface.defaults.container.margins = 10;
UserInterface.defaults.container.spacing = 10;
UserInterface.defaults.container.alignChildren = ["left", "top"];
UserInterface.defaults.container.orientation = "column";

UserInterface.defaults.group = aboutJS.utils.emptyObject("Group defaults");
UserInterface.defaults.group.orientation = "row";
UserInterface.defaults.group.alignChildren = ["left", "center"];
UserInterface.defaults.group.spacing = 10;
UserInterface.defaults.group.margins = 0;

UserInterface.defaults.control = aboutJS.utils.emptyObject("Control defaults");
UserInterface.defaults.control.width = 250;
UserInterface.defaults.control.height = UserInterface.defaults.lineHeight;
UserInterface.defaults.control.alignment = ["left", "fill"];
UserInterface.defaults.control.calculateLines = function cheight() {
    var _text = this.arguments[0];
    var _lines = _text.lines().length;
    return _lines * UserInterface.defaults.lineHeight;
}

UserInterface.saveData = [];


UserInterface.prototype = aboutJS.utils.emptyObject("[object UserInterface]");
UserInterface.prototype.getUIControls = function (arg) {
    if (arg instanceof Number) {
        if (0 < arg < this.controls.length - 1) {
            var control = this.controls[arg];
        } else if (arg == -1) {
            var control = this.controls.lastItem();
        } else {
            var control = null;
        }
    }

    if (control instanceof UIControls) {
        if (control.type == "spacer") {
            return this.getUIControls(control.index + 1);
        } else {
            return control;
        }
    } else {
        return null
    }
}

function _isJSONParseableString(string) {
    try {
        JSON.parse(string);
        return true
    } catch (err) {
        return false
    }
};

function _isScriptUIResourceString() {

};

function _stringResourceGetType(string) {
    var _type, _string
    _string = string.split(/\ |\{|\ \{/gm, 1)[0];
    _type = (!!_string.length) ? _string : undefined;
    return _type;
}

function _addParseDataString(stringData) {

}

function toPunctuation(input) {
    var replacements = [
        ["\n", "\u00AC\n"],
        ["\r", "\u00B6\n"],
        ["\x03", "\u29F5"],
        [" ", "\u00B7"],
        ["\u00A0", "\u2227"]
    ]
    var displayedString = new String(input)
    replacements.forEach(function (e) {
        displayedString = displayedString.replace(RegExp(e[0], "gm"), e[1]);
    });
    displayedString += "\uFE5F"
    return displayedString;
}

function fromPunctuation(input) {
    var replacements = [
        ["\n", "\u00AC"],
        ["\r", "\u00B6"],
        ["\x03", "\u29F5"],
        [" ", "\u00B7"],
        ["\u00A0", "\u2227"]
    ]
    var displayedString = new String(input)
    replacements.forEach(function (e) {
        displayedString = displayedString.replace(RegExp(e[1], "gm"), e[0]);
    });
    displayedString.replace("\uFE5F", "");
    return displayedString;
}

UserInterface.prototype.add = function (constructorString) {
    if (UserInterface.activeInstance == null) {
        throw ReferenceError("UserInterface has no active instances!")
    }
    var _cstring;
    if (typeof constructorString == "string") {
        _cstring = constructorString.split("\n");
        if (typeof _cstring == "string" && _cstring == constructorString) {
            _cstring = [constructorString]
        }
    } else if (constructorString instanceof Array) {
        _cstring = constructorString;
    } else {
        throw new TypeError("Invalid argument type for function add().\nExpected string || string[]; Received: " + typeof constructorString);
    };

    _cstring.forEach(function (constructor) {
        var instance = UIControls.parseResourceString(constructor);
        var currContLength = UserInterface.activeInstance.uicontrols.push(instance);
        var currIndex = currContLength - 1;
        var __instance = UserInterface.activeInstance.uicontrols.lastItem();
        __instance.parent = this;
        __instance.index = currIndex;
        var cntRef = __instance.elementConstructor.call();
        __instance.reference = cntRef;
        if (aboutJS.config.aboutJS.debug == true) { $.writeln("added UIControls [" + currIndex + "] : " + __instance.type + ", contents: " + __instance.contents + ".") }
    })

    return this.suigroups.length;
}

UserInterface.prototype.clear = function () {

    var ctls = this.uicontrols;
    this.uicontrols.forEach(function (e, i, t) {
        var toremove = e.reference.parent;
        UserInterface.activeInstance.container.remove(toremove);
    })

    if(this.container.children.length == 0){
        this.uicontrols = [];
        this.suigroups = [];
        return true
    }else{
        return false
    }
}

UserInterface.prototype.destroy = function () {
    this.window.close();
    this.clear();
    UserInterface.activeInstance = undefined;
   // delete aboutJS.modules.editor.exports.ui;
    return true
}


UserInterface.prototype.save = function () {
    var emptySave = aboutJS.utils.emptyObject("[object UserInterface SaveData]");
    var savedUI = Object.assign(aboutJS.utils.emptyObject("[object UserInterface]"), this);
    emptySave.data = savedUI;
    emptySave.timeStamp = Date.now();
    emptySave.index = UserInterface.saveData.length;
    var index = UserInterface.saveData.push(emptySave) - 1;
    if (index == emptySave.index) {
        return true
    } else {
        return false
    }
};

UserInterface.prototype.load = function (index) {
    var saveData = (index == -1 || index == undefined) ? UserInterface.saveData.lastItem() : UserInterface.saveData[index];
    if (!!saveData == true) {
        var _new = new UserInterface();
        Object.assign(_new, saveData.data);
        for (var p in _new) {
            this[p] = _new[p];
        };
        return $.writeln("Loaded UserInterface SaveData. Index: ", index, ", timestamp: ", saveData.timeStamp, ".");
    } else {
        return $.writeln("Could not load UserInterface SaveData. Index: ", index, ", timestamp: ", saveData.timeStamp, ".");
    }
}

UserInterface.prototype.setPanelName = function (itemNames) {

    if (itemNames instanceof Array) {
        var _len = itemNames.join(", ").length;
        if (_len < 40) {
            var _str = itemNames.join(", ");
        } else {
            var _str = "Editing " + this.controls.length + " Components:"
        }
    }

    if (itemNames instanceof String) {
        if (itemNames.length < 40) {
            var _str = itemNames;
        } else {
            var _str = "Editing " + this.controls.length + " Components:"
        }
    }

    if (itemNames == undefined) {
        var _str = "Editing " + this.controls.length + " Components:"
    }

    this.container.text = _str;
    return this.container.text == _str;
};

UserInterface.prototype.setWindowName = function (name) {
    (name == undefined) ? this.window.text = "aboutJS PageItem Editor" : this.window.text = name;
    return (this.window.text == name || this.window.text == "aboutJS PageItem Editor");
};



// function _iterateControls(target) {
//     var index = controls.indexOf(target);
//     target.onDeactivate = function () {
//         if (index != controls.length - 1) {
//             output[index] = target.text;
//         } else {
//             output[index] = target.text;
//             window.close();
//         }
//     }
// }

// function UIControls() {

//     if (typeof arguments[0] == "object" && arguments.length == 1 && arguments[0] != null) {
//         Object.assign(this, arguments[0]);
//     } else {
//         if (arguments.length == 3 && arguments[0] instanceof Number && arguments[1] instanceof String && arguments[2] instanceof String) {
//             this.lines = arguments[0];
//             this.label = arguments[1];
//             this.content = arguments[2];
//         } else {
//             if (arguments.length == 2 && arguments[0] instanceof String && arguments[1] instanceof String) {
//                 this.label = arguments[0];
//                 this.content = arguments[1];
//             } else if (arguments.length == 1 && arguments[0] instanceof Number) {
//                 this.lines = 0;
//             }

//         }
//         switch (this.lines) {
//             case 0:
//                 this.type = "spacer";
//                 this.label = "";
//                 this.content = "";
//                 this.dimensions.height = 0;
//                 break;
//             case 1:
//                 this.type = "singleline";
//                 this.dimensions.height = UIControls.line.height;
//                 break;
//             default:
//                 this.type = "multiline";
//                 this.dimensions.height = this.lines * UIControls.line.height;
//                 break;
//         };
