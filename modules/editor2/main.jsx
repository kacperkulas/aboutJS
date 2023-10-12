var selection = require("selection");
var UIComponent = require("ui2").UIComponent;

function Editor(){

};

Editor.run = function(){
    Editor.ui = new UIComponent();
    var names = selection.items.get("name");
    var items = selection.items.slice(0);
    var processes = names.map(function(e,i){
        try{
            return require.local("editor2/pageitems/"+e+".jsx");
        }catch(err){
            return null
        }
    })
    processes.forEach(function(e,i){
        if(e == null){
            return
        };
        e.ui.text = e.get.call(items[i]);
        e.ui.parent = parent(items[i]);
        Editor.ui.add(e.ui.type, e.ui.label, e.ui.text, e.ui.parent);
    });

    Editor.ui.show();
    var newValues = Editor.ui.results;

    newValues.forEach(function(e,i){
        if(processes[i]==null){
            return
        }
        processes[i].set.call(items[i], e);
    });

    return true;
}

function parent(item){
    var pnt = item.parent;
    if(pnt instanceof Spread){
        return undefined
    }
    if(typeof pnt.name == "undefined"){
        return pnt.constructor.name+"["+pnt.id+"]";
    }
    return pnt.name+"["+pnt.id+"]";
};

module.exports = Editor;

