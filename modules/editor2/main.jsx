var selection = require("selection");
var UIComponent = require("ui2").UIComponent;

function Editor(){

};

Editor.run = function(){
    var references = [], processes = [];
    Editor.ui = new UIComponent();
    selection.items.forEach(function(item){
        var process;

        try{
            process = require.local("editor2/pageitems/"+item.name+".jsx");
        }catch(err){
            if(err.message.split(":")[0]=="ResolveError"){
                return
            }else{
                throw err
            }
        }
        if(process.ui.type != "custom"){
            process.ui.text = process.get.call(item);
        }
        process.ui.parent = parent(item);
        Editor.ui.add(process.ui.type, process.ui.label, process.ui.text, process.ui.parent);
        references.push(item);
        processes.push(process);
    });

    var results = Editor.ui.show();
    results.forEach(function(result, index){
        app.doScript(function(){processes[index].set.call(references[index], result);}, ScriptLanguage.JAVASCRIPT, undefined, UndoModes.ENTIRE_SCRIPT, "aboutJS Editor: "+references[index].name);
    })    
}

function parent(item){
    var pnt = item.parent;
    if(pnt instanceof Spread){
        return null
    }
    if((!!pnt.name)==false){
        return pnt.constructor.name+"["+pnt.id+"]";
    }else{
        return pnt.name+"["+pnt.id+"]";
    }
};

function recursiveParent(item){
    var array = new Array(2);
    var parnt = item.parent;
    var current = item;
    array.forEach(function(e,i,t){
        if(parnt instanceof Spread){
            return;
        }else{
            t.push(1);
            current = parnt;
            parnt = current.parent || current.parentTextFrames[0];
            return;
        }
    })
    if((!!current.name)==false){
        return current.constructor.name+"["+current.id+"]";
    }else{
        return current.name+"["+current.id+"]";
    }
}

module.exports = Editor;

