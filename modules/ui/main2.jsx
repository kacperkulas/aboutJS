var UIControls = aboutJS.require("ui/uiControls.jsx");
var localmodule = aboutJS.require("wrapper").loader;


function UserInterface() {
    if(Object.prototype.isPrototypeOf.call(UserInterface.prototype, this)){
        throw Error("UserInterface has no constructor and is initialized via UserInterface.init() call.")
    }
    if (UserInterface.activeInstance != null){
        if(aboutJS.config.aboutJS.debug == true){$.writeln("Warning: UserInterface instance is already constructed, returning active instance.")}
        return UserInterface.activeInstance;
    }
}

function newInstance(){
    UserInterface.activeInstance = new Object.EMPTY("[object UserInterface]");
    UserInterface.activeInstance.groups = [];
    UserInterface.activeInstance.controls = [];
    UserInterface.activeInstance.input = [];
    UserInterface.activeInstance.output = [];
}


UserInterface.activeInstance = null;
UserInterface.constructors = localmodule("ui/constructors.jsx");
UserInterface.defaults = localmodule("ui/defaults.jsx")

UserInterface.prototype = new Object.EMPTY("[object UserInterface]");

UserInterface.init = function(windowType){
    if(UserInterface.activeInstance != null){
        throw Error("UserInterface is already initialized.");
    }

    newInstance();
    switch(windowType){
        default:
        case "dialog":
            UserInterface.constructors.dialog();
            break;
        case "palette":
            break;
        case "window":
            break;
    }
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
