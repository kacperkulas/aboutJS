

function _isUIControlsInstance(object) {

}

function _isPageItemInstance(object) {
    if (typeof object.isValid != "undefined" && object.isValid == true) {
        return "Group TextFrame Rectangle Text Document".includes(object.constructor.name);
    }
    return false
}

function _isModuleInstance(object) {
    if (typeof object == "string" && File(object).exists) {
        return true
    } else if (object instanceof File && File(object).exists) {
        return true
    } else {
        return false
    }
}

function _isModuleFile(object) {
    if (_isModuleInstance(object) == true && object instanceof File) {
        return true
    } else {
        return false
    }
};

function _isModulePath(object) {
    if (_isModuleInstance(object) == true && typeof object == "string") {
        return true
    } else {
        return false
    }
};


function EditorStrategy() {
    _EditorStrategyTypedef.call(this);
    _EditorStrategyModuleLoader.call(this, arguments[0]);
}

function _EditorStrategyTypedef() {
    //aboutJS.utils.emptyObject.call(this, "[object EditorStrategy]")
    // this.__proto__ = null;
    this.name = "";
    this.isValid = false;
    this.ui = aboutJS.utils.emptyObject("EditorStrategy UI Component")
    this.ui.label = "";
    this.ui.controls = "";
    this.ui.lines = 0;
    this.ui.resourceString = "";
    this.ui.helpString = "";
    this.conditions = [];
    this.components = [];
};


function _EditorStrategyModuleLoader(file) {
    if (_isModuleInstance(file) == false) {
        throw new ReferenceError("file is not a valid EditorStrategy module!");
    }
    var __filestring;
    if (_isModuleFile(file) == true) {
        __filestring = aboutJS.utils.readFile(file.fullName);
    } else {
        __filestring = aboutJS.utils.readFile(file);
    }

    //var __instance = new EditorStrategy;
    var wrapper = Function("strategy", __filestring);
    wrapper(this, __filestring);
    this.isValid = true;
};



EditorStrategy.prototype.__proto__ = null;
EditorStrategy.prototype.ui = aboutJS.utils.emptyObject("EditorStrategy UI Component");


EditorStrategy.prototype.valueOf = function () {
    if (this.name == "") {
        return "[object EditorStrategy]"
    } else {
        return "EditorStrategy: " + this.name;
    }
};

EditorStrategy.prototype.toString = function () {
    return this.valueOf();
};

EditorStrategy.prototype.canProcess = function (pageitem) {
    var results = [];
    this.conditions.forEach(function (e, i) {
        var teststring = "return " + e;
        var test = Function("pageitem", teststring);
        var result = test(pageitem);
        results.push(result)
    })

    if (results.unique().length == 1 && results.unique()[0] == true) {
        return true
    } else {
        return false
    }
};

EditorStrategy.prototype.getUIString = function () {
    if (this.canProcess(arguments[0]) == false) { return null };
    var __uistring = '%type {lines:%lines, label:"%label", contents:"%contents", help:"%help"}'
    var __replacements = new Object.EMPTY();
    __replacements["%type"] = this.ui.controls;
    __replacements["%lines"] = this.ui.lines;
    __replacements["%contents"] = this.contentGetter(arguments[0]);
    __replacements["%label"] = this.ui.label;
    __replacements["%help"] = this.ui.help.toUnicode();
    Object.entries(__replacements).forEach(function (e) {
        __uistring = __uistring.replace(RegExp(e[0], "m"), e[1]);
    });
    return __uistring;
}

EditorStrategy.prototype.getComponents = function(pageitem){

    if(this.components.length == 0){
        return null
    };
    var composedOf = this.components.map(function(e,i){
        var wrapperstring = "return " + e;
        var wrapper = Function("pageitem", wrapperstring);
        var component = wrapper(pageitem);
        return component;
    });

    return composedOf;
}

module.exports = EditorStrategy;