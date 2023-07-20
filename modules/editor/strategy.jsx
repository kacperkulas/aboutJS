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
    this.identify = null;
    this.getContent = null;
    this.setContent = null;
    this.references = aboutJS.utils.emptyObject("EditorStrategy References");
    this.references.pageitem = null;
    this.references.uicontrols = null;
    this.references.strategyfile = null;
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
    }
}


function _EditorStrategyModuleConstructor(file){
    var __filestring = aboutJS.utils.readFile(file);
    var wrapper = Function("class, strategy", __filestring);
    var __instance = new EditorStrategy;
    wrapper(EditorStrategy, __instance);
    __instance.isValid = true;
    return __instance;
};

// function _EditorStrategySetReference(object){
//     if((typeof object != "undefined" || typeof object == "object" && object != null)){
//         switch(true){
//             case object instanceof UIControls:
//                 this.references.uicontrols = object;
//                 return;
//             case object 
//         }

//     }
// }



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
}