aboutJS.require("polyfills");

function EditorQueue(){
    this.currentIndex = 0;
    this.length = 0;
    this.items = [];
}

EditorQueue.prototype = aboutJS.utils.emptyObject("[object EditorQueue]");
EditorQueue.prototype.remove = function(arg){
    switch(true){
        case arg instanceof String:
            var item = this.items.whose({name: arg});
            var index = item.parentIndex;
            this.items.remove(index);
            break;
        case arg instanceof EditorGroup:
            var index = this.items.indexOf(arg);
            this.items.remove(index);
            break;
        case arg instanceof Number:
            this.items.remove(arg);
            break;
    };

    _updateQueue.call(this);
    return this.length;
};

EditorQueue.prototype.add = function(arg){
    if(typeof arg == "undefined"){
        arg = new EditorGroup();
    }
    if(!(arg instanceof EditorGroup)){
        return new Error("TypeError: Only EditorGroup instances can be added to queue. Attempted adding " + arg.constructor.name + ".");
    }

    this.length = this.items.push(arg);
    return this.items[this.length-1];
};

EditorQueue.prototype.clear = function(){
    try {
        this.currentIndex = 0;
        this.length = 0;
        this.items = [];
        return true
    } catch (error) {
        aboutJS.log(["Could not clear EditorQueue."],[error.message],["line: ", error.source.lines()[error.line]]);
        return false
    }
};



function EditorGroup(){
    this.parentIndex = 0;
    this.name = undefined;
    this.labels = [];
    this.controls = [];
    this.frames = [];
    this.panelName = undefined;
    this.uiData = undefined;
    this.parent = undefined;
    this.userInput = [];
    this.uiOutput = [];
    this.modifiers = aboutJS.utils.emptyObject("PageItem Content Modifiers");
    this.modifiers.userInput = [];
    this.modifiers.uiOutput = [];
    this.contentGetters = [];
    this.contentSetters = [];
    this.priorityList = [];    
    this.functions = [];
}

function EditorFrame(){
    this.name = undefined;
    this.label = "";
    this.control = "";
    this.frame = undefined;
    this.panelName = "";
    this.modifier = aboutJS.utils.emptyObject("PageItem Content Modifier");
    this.modifier.userInput = undefined;
    this.modifier.uiOutput = undefined;
    this.contentGetter = undefined;
    this.contentSetter = undefined;
    this.priority = NaN;
}

function EditorItem(){
    switch(arguments[0]){

    }
}

function _addFromFrame(editorframe){

};

function _addFromProperty(key, value){

};

function _getPanelName(){

};

function _updateQueue(){
    length = items.length;
    items.forEach(function(e,i,t){
        return e.parentIndex = i;
    });
}

