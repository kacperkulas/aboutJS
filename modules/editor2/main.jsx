var selection = require("selection");
var UIComponent = require("ui2").UIComponent;

function Editor(){

};

Editor.selection = new Object.EMPTY("Editor Selection Utilities")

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
            process.ui.content = process.get.call(item);
        }
        process.ui.parent = parent(item);
        Editor.ui.add(process.ui.type, process.ui.label, process.ui.content, process.ui.parent);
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
    var flag = false;
    var result = item;
  function itemParent(thisarg){
    if(Object.prototype.hasOwnProperty.call(thisarg, "parent")){
        if(thisarg.parent instanceof (Spread || Page || Document || Application)){
            flag = true;
            return thisarg
        }else if(thisarg.parent instanceof Character){
            return itemParent(thisarg.parent.parentTextFrames[0]);
        }else{
            return itemParent(thisarg.parent);
        }
      }
    }
    var counter = 0;
    while(flag==false || counter < 64){
        result = itemParent(result);
    }
    return result;

}

module.exports = Editor;

