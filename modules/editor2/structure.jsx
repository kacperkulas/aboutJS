function EditorStructureFromPageItem(pageitem){
    var instance = this;
    this.base = pageitem || app.selection[0];
    this.components = this.base.allPageItems.slice();
    this.id = this.base.id;
    this.name = this.base.name;
    this.displayedName = ((!!this.name) == true) ? this.name+"["+this.id+"]" : this.base.constructor.name+"["+this.id+"]";
    this.processes = this.components.map(function(component,i){
        var process;
        try{
            process = require.local("editor2/pageitems/"+component.name+".jsx");
            process.toString = function(){return component.name}
        }catch(err){
            if(err.message.split(":")[0] == "ResolveError"){
                process = null;
                instance.components[i] = null;
            }else{
                throw err
            };
        }
        return process;
    });
    this.processes = this.processes.nonEmpty();
    this.components = this.components.nonEmpty();
    this.ui = this.processes.map(function(proc, i){
        var dataObj = new Object.EMPTY(instance.components[i].name);
        dataObj.type = proc.ui.type;
        dataObj.label = proc.ui.label;
        dataObj.text = proc.get.call(instance.components[i]);
        dataObj.parent = instance.displayedName;
        return dataObj;
    })
}

function EditorStructureFromSelectionIndex(index){
    var selection = Editor.selection;
    var instance = this;
    this.base = selection.main[index];
    this.components = selection.pageitems[index];
    this.id = this.base.id;
    this.name = this.base.name;
    this.displayedName = ((!!this.name) == true) ? this.name+"["+this.id+"]" : this.base.constructor.name+"["+this.id+"]";
    this.processes = this.components.map(function(component,i){
        var process;
        try{
            process = require.local("editor2/pageitems/"+component.name+".jsx");
            process.toString = function(){return component.name}
        }catch(err){
            if(err.message.split(":")[0] == "ResolveError"){
                process = null;
                instance.components[i] = null;
            }else{
                throw err
            };
        }
        return process;
    });
    this.processes = this.processes.nonEmpty();
    this.components = this.components.nonEmpty();
    this.ui = this.processes.map(function(proc, i){
        var dataObj = new Object.EMPTY(instance.components[i].name);
        dataObj.type = proc.ui.type;
        dataObj.label = proc.ui.label;
        dataObj.text = proc.get.call(instance.components[i]);
        dataObj.parent = instance.displayedName;
        return dataObj;
    })
}
function EditorStructure(from){
    if(this instanceof EditorStructure){
        switch(true){
            case from instanceof Number:
                EditorStructureFromSelectionIndex.call(this,from);
            case from instanceof PageItem:
            case from instanceof Group:
                EditorStructureFromPageItem.call(this, from);
        }
    }
}
EditorStructure.prototype = new Object.EMPTY("[object EditorStructure]");
EditorStructure.prototype.commit = function(){
    var instance = this;
    var data = require("editor2").ui.data;
    var results = require("editor2").ui.results.map(function(r,i){
        if(data[i].parent == instance.displayedName){
            return r
        }else{
            return undefined
        }
    }).nonEmpty();
    results.forEach(function(r,i){
        function work(){instance.processes[i].set.call(instance.components[i], r);}
        app.doScript(work, ScriptLanguage.JAVASCRIPT, undefined, UndoModes.ENTIRE_SCRIPT, "Edycja: "+instance.processes[i].toString());
    })
};

module.exports = EditorStructure;