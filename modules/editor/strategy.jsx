function EditorStrategy(){
    _EditorStrategyTypedef.call(this);
}

function _EditorStrategyTypedef(){
    aboutJS.utils.emptyObject.call(this, "[object EditorStrategy]")
    this.__proto__ = null;
    this.name = "";
    this.isValid = false;
    this.ui = aboutJS.utils.emptyObject("EditorStrategy UI Component")
    this.ui.label = "";
    this.ui.controls = "";
    this.ui.lines = 0;
    this.ui.resourceString = "";
    this.ui.helpString = "";
    this.identifyConditions = [];
    this.getContent = null;
    this.setContent = null;
};

function _isUIControlsInstance(object){
    
}

function _isPageItemInstance(object){
    if(typeof object.isValid != "undefined" && object.isValid == true){
       return "Group TextFrame Rectangle Text Document".includes(object.constructor.name);
    }
    return false
}

function _isModuleInstance(object){
    if(typeof object == "string" && File(string).exists){
        return true
    }else if(object instanceof File && File(string).exists){
        return true
    }else{
        return false
    }
}

function _isModuleFile(object){
    if(_isModuleInstance(object)==true && object instanceof File){
        return true
    }else{
        return false
    }
};

function _isModulePath(object){
    if(_isModuleInstance(object)==true && object instanceof String){
        return true
    }else{
        return false
    }
};


function _EditorStrategyModuleConstructor(file){
    if(_isModuleInstance(file)==false){
        throw new ReferenceError("file is not a valid EditorStrategy module!");
    }

    if(file instanceof File){
        var __filestring = aboutJS.utils.readFile(file.fullName);
    }else{
        var __filestring = aboutJS.utils.readFile(file);
    }

    var wrapper = Function("class, strategy", __filestring);
    var __instance = new EditorStrategy;
    wrapper(EditorStrategy, __instance);
    __instance.isValid = true;
    return __instance;
};



EditorStrategy.prototype.__proto__=null;

EditorStrategy.prototype.valueOf = function(){
    if(this.name == ""){
        return "[object EditorStrategy]"
    }else{
        return "EditorStrategy: " + this.name;
    }
};

EditorStrategy.prototype.toString = function(){
    return this.valueOf();
};

EditorStrategy.prototype.canProcess = function(pageitem){
    var results = [];
    this.identifyConditions.forEach(function(e,i){
        var teststring = "return " + String(e[0]) + "==" + String(e[1]) + ";"
        var test = Function("pageitem", teststring);
        var result = test(pageitem);
        results.push(result)
    })

    if(results.unique().length == 1 && results.unique()[0] == true){
        return true
    }else{
        return false
    }


}