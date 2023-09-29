var UIControls = aboutJS.require("ui/uiControls.jsx");
var localmodule = aboutJS.require("wrapper").loader;


function UserInterface() {
    if (UserInterface.activeInstance != null){
        if(aboutJS.config.aboutJS.debug == true){$.writeln("Warning: UserInterface instance is already constructed, returning active instance.")}
        return UserInterface.activeInstance;
    }

    if((UserInterface.activeInstance == null) && (Object.prototype.isPrototypeOf.call(UserInterface.prototype, this) == true)){
        UserInterface.activeInstance = this;
    }

}

UserInterface.activeInstance = null;
UserInterface.constructors = localmodule("ui/constructors.jsx");
UserInterface.defaults = localmodule("ui/defaults.jsx")

UserInterface.prototype = new Object.EMPTY("[object UserInterface]");
UserInterface.prototype.groups = [];
UserInterface.prototype.controls = [];
UserInterface.prototype.output = [];
UserInterface.prototype.isReady = false;

UserInterface.prototype.add = function (constructorString) {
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
        var currContLength = UserInterface.activeInstance.controls.push(instance);
        var currIndex = currContLength - 1;
        var __instance = UserInterface.activeInstance.controls.lastItem();
        __instance.parent = this;
        __instance.index = currIndex;
        if (aboutJS.config.aboutJS.debug == true) { $.writeln("added UIControls [" + currIndex + "] : " + __instance.type + ", contents: " + __instance.contents + ".") }
    })

    return this.controls.length;
}

UserInterface.prototype.build = function(type){
    if(typeof type == "undefined"){
        type = "dialog";
    };

    if(typeof this.window == "undefined" || typeof this.container == "undefined"){
        UserInterface.constructors[type]();
    }

    if(this.controls.length > 0){
        this.controls.forEach(function(control,i,t){
            var group = UserInterface.constructors.group();
            UserInterface.constructors.label(control.label);
            UserInterface.constructors[control.type](control.contents);
        })
    }

    if(this.controls.length == this.groups.length && this.groups.length > 0){
        this.isReady = true;
        return UserInterface.activeInstance;
    }else{
        return
    }
};

UserInterface.prototype.show = function(){
    if(this.isReady == false){
        throw ReferenceError("UserInterface is not ready: UserInterface.window object is invalid.")
    }
    var callbacks = localmodule("ui/callbacks.jsx");
    this.window.onShow = callbacks.window.onShow;
    this.window.onClose = callbacks.window.onClose;
    this.container.onShow = callbacks.container.onShow;
    this.groups.lastItem().onDeactivate = callbacks.control.lastControlOnDeactivate;

    var opcode = this.window.show();
    if(opcode){
        return this.output;
    }else{
        return UserInterface.activeInstance.output
    }
};

UserInterface.prototype.clear = function(){
    this.isReady = false;
    this.groups = [];
    var cDel = delete this.container;
    var wDel = delete this.window;
    if((cDel&&wDel)==true){
        return true
    }else{
        return false
    }
};

UserInterface.prototype.clearAll = function(){
   this.controls = [];
   this.output = [];
   var wasCleared = UserInterface.prototype.clear.call(this);
   return wasCleared;
};

module.exports.User

