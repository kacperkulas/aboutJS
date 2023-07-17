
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
    var controlsGroup = target.container.add("group", undefined, { name: "controlsGroup_" + target.controlGroups.length });
    controlsGroup.orientation = "row";
    controlsGroup.alignChildren = ["left", "center"];
    controlsGroup.spacing = 10;
    controlsGroup.margins = 0;

    controlsGroup.index = target.controlGroups.push(controlsGroup) - 1;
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
    
    this.currentIndex = 0;
    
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

    this.controlGroups = [];
    this.controls = [];
    this.input = [];
    this.output = [];

    this.isReady = false;

    UserInterface.activeInstance = this;
}



UserInterface.activeInstance = null;
UserInterface.constructors = aboutJS.utils.emptyObject("UserInterface elements constructors");
UserInterface.constructors.group = function() {
    var controlsGroup = this.container.add("group", undefined, { name: "controlsGroup_" + this.controlGroups.length });
    controlsGroup.orientation = "row";
    controlsGroup.alignChildren = ["left", "center"];
    controlsGroup.spacing = 10;
    controlsGroup.margins = 0;

    controlsGroup.index = this.controlGroups.push(controlsGroup) - 1;
    return this.container['controlsGroup_' + controlsGroup.index];
};
UserInterface.constructors.label = function(text) {
    var _n = (typeof this["label"] != "undefined") ? "control" : "label";
    var label = this.add("statictext", undefined, undefined, { name: _n, multiline: true });
    label.text = text;
    label.preferredSize.width = UserInterface.defaults.control.width;
    label.preferredSize.height = UserInterface.defaults.lineHeight;
    label.justify = "center";
    label.index = this.index;
    return this[_n];
};
UserInterface.constructors.singleline = function(text, width, height) {
    var control = this.add('edittext {properties: {name: "control", multiline: false}}');
    control.text = text;
    control.preferredSize.width = (width || UserInterface.defaults.control.width)
    control.preferredSize.height = (height || UserInterface.defaults.lineHeight);
    control.alignment = ["left", "fill"];
    control.index = this.index;
    return this["control"];
};
UserInterface.constructors.multiline = function(text, width, height) {
    var control = this.add('edittext {properties: {name: "control", multiline: true}}');
    control.text = text;
    control.preferredSize.width = (width || UserInterface.defaults.control.width)
    control.preferredSize.height = (height || UserInterface.defaults.lineHeight*text.lines().length);
    control.alignment = ["left", "fill"];
    control.index = this.index;
    return this["control"];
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
    if(UserInterface.activeInstance != null){
        return "Editing " + UserInterface.activeInstance.controlGroups.length + " Items:" 
    }else{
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
UserInterface.defaults.control.calculateLines = function cheight(){
    var _text = this.arguments[0];
    var _lines = _text.lines().length;
    return _lines*UserInterface.defaults.lineHeight;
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

UserInterface.prototype.addControlGroup = function addControls() {
    var control = new UIControls(arguments);
    var _index = this.controls.push(control) - 1;
    this.controls.lastItem().add(this);
    this.controls.lastItem().add = null;
    this.controls.lastItem().index = _index;
    return this.controls.length;
};

UserInterface.prototype.addMultiple = function (array) {
    var controlsCount = 0;
    var _this = this;
    array.forEach(function (e) {
        controlsCount = _this.addControlGroup(e)
        return
    });
    return controlsCount;
};

UserInterface.prototype.preflight = function (verbose) {
    var tsStart = Date.now();
    var log = [];
    var status = [];
    var firstError = null;
    var errors = 0;
    var messages = {
        header: "Index:    Message:    Time:    Since Call[ms]:    Timestamp:\n\n",
        start: "Preflight started: ",
        window: "Checking UserInterface window object: ",
        windowName: "WARNING: Window name is not set. Default will be used.",
        windowGo: "OK. (Not undefined and instance of Window).",
        windowNoGo: "FAILED. (this.window is either undefined or not an instance of Window)",
        container: "Checking UserInterface container object: ",
        containerName: "WARNING: Container name is not set. Default will be used.",
        containerNameSet: "Container name set: ",
        containerGo: "OK. (Not undefined and instance of Panel).",
        containerNoGo: "FAILED. (this.container is either undefined or not an instance of Panel)",
        controls: "Checking applied UIControls objects: ",
        noControls: "FAILED: There are no controls queued! (controls.length == 0)",
        controlReferencesGo: "UIControl referenced ScriptUI elements: OK. (All controls are referenced.)",
        controlReferencesNoGo: "UIControl referenced ScriptUI elements: FAILED. (References are missing.)",
        controlGroups: "Checking ScriptUI control elements: ",
        controlGroupsGo: "ScriptUI elements: OK. (All groups have defined labels and controls)",
        controlGroupsGo: "ScriptUI elements: FAIL. (Not all control groups have defined labels and controls)",
        undefinedLabel: "FAILED. ScriptUI control is missing a label object at index: ",
        undefinedControl: "FAILED. ScriptUI control is missing at index: ",
        undefinedLabelText: "FAILED. Control element label text is undefined or not a String intance at index: ",
        undefinedControlText: "FAILED. Control element text is undefined or not a String instance at index: ",
        windowOnCloseUndefined: "OnClose callback: FAILED. (typeof window.onClose is undefined instead of function)",
        controlGroupOnChange: "ScriptUI control is missing onChange callback at index: ",
        windowBadSize: "Window size mismatch, should be minimum around 300x50 px, is instead: "
    }

    function m(message, arg) {
        var _ts = Date.now();
        var _msg = ["[" + log.length + "]", messages[message], (arg == undefined) ? "" : arg, _date(), _ts - tsStart, _ts].join("  ") + "\n";
        log.push(_msg);
        if (verbose) {
            $.writeln(_msg);
            return
        }
    }

    function e() {
        firstError = log.lastItem();
        errors += 1;
        return "\n".pad("l", firstError, String.SHADE3) + firstError + "\n".pad("l", firstError, String.SHADE3) ;
    }

    m("header");
    m("start");
    m("window");
    if (this.window.text == "aboutJS PageItem Editor") { m("windowName") };
    if (typeof this.window != "undefined" && this.window instanceof Window) {
        status.push(true)
        m("windowGo");
    } else {
        status.push(false)
        m("windowNoGo");
        return e();
    };
    m("container");
    if (this.container.text == "") {
        m("containerName")
        var name = this.controlGroups.length + " PageItems:";
        this.container.text = name;
        m("containerNameSet", name);
    }
    if (typeof this.container != "undefined" && this.container instanceof Panel) {
        status.push(true)
        m("containerGo");
    } else {
        status.push(false)
        m("containerNoGo");
        return e();
    };
    m("controls");
    if(this.controls.length == 0){
        status.push(false)
        m("noControls");
        return e();
    }
    if (this.controls.map(function (e) { return e.reference }).nonEmpty().length == this.controls.length) {
        status.push(true)
        m("controlReferencesGo");
    } else {
        status.push(false)
        m("controlReferencesNoGo");
        return e();
    };

    var cgTest = this.controlGroups.map(function (e) {

        var okay = true;

        var labelInstance = e["label"] instanceof StaticText;
        if (!labelInstance) {
            status.push(false);
            m("undefinedLabel", e.index);
            return e();
            okay = false;
        } else {
            status.push(true);
        }

        var labelText = typeof e["label"].text;
        if (labelText != "string") {
            status.push(false);
            m("undefinedLabel", e.index);
            return e();
            okay = false;
        } else {
            status.push(true);
        };

        var controlInstance = e["control"] instanceof EditText;
        if (!controlInstance) {
            status.push(false);
            m("undefinedControl", e.index);
            return e();
            okay = false;
        } else {
            status.push(true);
        }

        var controlText = typeof e["control"].text;
        if (controlText != "string") {
            status.push(false);
            m("undefinedControlText", e.index);
            return e();
            okay = false;
        } else {
            status.push(true);
        };

        var controlOnChange = typeof e["control"].onChange;
        if (controlOnChange != "function") {
            status.push(false);
            m("controlGroupOnChange", e.index);
            return e();
            okay = false;
        } else {
            status.push(true);
        };


        if (!okay) { return e } else { return null };
    }).unique();

    if (cgTest.length == 1 && cgTest[0] == null) {
        status.push(true);
        m("controlGroupsGo");
    } else {
        status.push(false);
        m("controlGroupsNoGo");
        return e();
    }

    if (typeof this.window.onClose == "undefined") {
        status.push(false);
        m("windowOnCloseUndefined");
        return e();
    } else {
        status.push(true);
    };

    var w = this.window.size[0];
    var h = this.window.size[1];
    if (w < 200 || h < 50) {
        m("windowBadSize");
        return e();
    }
};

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

function __type(lines){
    switch(lines){
        case 0: return "spacer"
        case 1: return "singleline"
        default: return "multiline"
    }
}

function __lines(type){
    switch(type){
        case "spacer": return 0;
        case "singleline": return 1;
        default: return 3;
    }
}


function UIControls(data) {

    var __instance = new Object();
    __instance.setPrototypeOf(__instance, UIControls.prototype);

    switch (true) {
        case typeof data == "object":
            Object.entries(data).forEach(function (e) {
                if (typeof __instance[e[0]] !== "undefined" && e[0] != "toString") {
                    __instance[e[0]] = e[1];
                }
                if (e[0] == "content") {
                    __instance["contents"] = e[1];
                }
            });

            return __instance;

        case (typeof data == "string" && data.search(/\r/gm) > 0):
            var _data = data.paragraphs().forEach(function (e) {
                var row = e.remove("\'").remove("\"").toLowerCase().split("=");
                var key = row[0];
                var value = row[1];
                if (typeof __instance[key] != "undefined") {
                    return __instance[key] = value;
                } else {
                    return
                }
            })

            return __instance;

        case (typeof data == "string"  && data.search(/\r/gm) == -1):
            try {
                var _data = aboutJS.require("JSON").parse(data);
            } catch (e) {
                break
            };
            Object.assign(__instance, _data);
            return __instance;

        case (arguments.length == 3 && [typeof arguments[0], typeof arguments[1], typeof arguments[2]].join(" ") == "number string string"):
            __instance.lines = arguments[0];
            __instance.label = arguments[1];
            __instance.contents = arguments[2];
            __instance.type = __type(arguments[0])
            return __instance;

        case (arguments.length == 3 && [typeof arguments[0], typeof arguments[1], typeof arguments[2]].join(" ") == "string string string"):
            __instance.type = arguments[0];
            __instance.label = arguments[1];
            __instance.contents = arguments[2];
            __instance.lines = __lines(arguments[0])
            return __instance;

        case (arguments.length == 1 && arguments[0] instanceof Number):
            __instance.lines = arguments[0];
            __instance.label = "";
            __instance.contents = "";
            __instance.type = __type(arguments[0]);
            return __instance;

        default:
            aboutJS.log(["Warning! Insufficient arguments to provide a valid UIControls object."], ["Returning prototypal version instead. Data stack: "], [Object.entries(data).join("\n")]);
            return __instance;

    }
}

UIControls.singleline = function singleline(width, height) {
    var g = UserInterface.constructors.group(UserInterface.activeInstance);
    UserInterface.constructors.label(this.label, width, height, g);
    UserInterface.constructors.singleline(this.content, width, height, g);
    return g["control"];
};

UIControls.multiline = function multiline(width, height) {
    var g = UserInterface.constructors.group(UserInterface.activeInstance);
    UserInterface.constructors.label(this.label, width, height, g);
    UserInterface.constructors.multiline(this.content, width, height, g);
    return g["control"];
}

UIControls.spacer = function spacer(width, height) {
    var g = UserInterface.constructors.group(UserInterface.activeInstance);
    UserInterface.constructors.label(this.label, width, 0, g);
    UserInterface.constructors.singleline(this.content, width, 0, g);
    return g["control"];
}

UIControls.prototype = aboutJS.utils.emptyObject("[object UIControls]");
UIControls.prototype.__superclass__ = UserInterface;
UIControls.prototype.constructor = UIControls;
UIControls.prototype.type = "";
UIControls.prototype.lines = NaN;
UIControls.prototype.label = "";
UIControls.prototype.content = "";
UIControls.prototype.index = NaN;
UIControls.prototype.reference = null;
UIControls.prototype.output = "";
UIControls.prototype.parent = null;
UIControls.prototype.isValid = false;

UIControls.prototype.add = function add(target) {
    this.parent = target;
    switch(this.lines){
        case 0: this.reference = UIControls.spacer.call(this); break;
        case 1: this.reference = UIControls.singleline.call(this); break;
        default: this.reference = UIControls.multiline.call(this, undefined, this.lines*UserInterface.defaults.lineHeight); break;
    }
    this.isValid = true;
    return this.reference;
};

UIControls.prototype.nextControl = function () {
    if (this.parent == null) {
        return undefined;
    }
    var nControl = this.parent.getUIControls(this.index + 1);
    if (nControl instanceof UIControls) {
        if (nControl.type == "spacer") {
            return nControl.nextControl();
        } else {
            return nControl
        }
    } else {
        return null
    }
};

UIControls.prototype.previousControl = function () {
    if (this.parent == null) {
        return undefined;
    }
    var pControl = this.parent.getUIControls(this.index - 1);
    if (pControl instanceof UIControls) {
        if (pControl.type == "spacer") {
            return pControl.previousControl();
        } else {
            return pControl
        }
    } else {
        return null
    }
};

UIControls.prototype.stringify = function (minified) {
    var string = '{\
            \"type\" : \"'+ this.type + '\",\
            \"label\" : \"'+ this.label + '\",\
            \"contents\" : \"'+ this.contents + '\",\
            \"lines\" : '+ this.lines + ',\
            \"index\" : '+ (this.index || "null") + ',\
            \"output\" : \"'+ this.output + '\",\
            \"dimensions\" : {\
                \"height\" : '+ this.dimensions.height + ',\
                \"width\" : '+ this.dimensions.width + '\
            }\
        }';

    if (minified == true) {
        return string.remove("\n").remove("\t").replace(/\ \:\ /gm, ":").replace(/\ +/gm, "");
    } else {
        return string;
    }
}

UIControls.prototype.parse = function (string) {
    var object = aboutJS.require("JSON").parse(string);
    var instance = object.setPrototypeOf(object, this.constructor.prototype);
    return Object.assign(this, instance);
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
