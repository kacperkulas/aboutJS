var Field = require.local("modularitem/field.jsx");

function ModularItem(pageitem, typedef){
    var self = this;
    if(typeof app.activeDocument.modules == "undefined"){
        app.activeDocument.modules = [];
    }
    this.id = app.activeDocument.modules.length;
    this.definition = typedef
    this.reference = pageitem
    this.reference.allPageItems.forEach(function(item){
        item.module = self.id;
    });
    this.pageItems = this.reference.pageItems.everyItem().getElements();
    this.allPageItems = this.reference.allPageItems;
    this.parentPage = this.reference.parentPage
    this.properties = require.local(this.definition);
    this.tag = "";
    this.fields = [];
    //init fields
    for(var field in this.properties.fields){
        if(Object.prototype.hasOwnProperty.call(Object.prototype, field) == true){
            continue
        }else{
            var f = new Field(this.reference, this.properties.fields[field]);
            this.fields.push(f);
        }
    }
    app.activeDocument.modules.push(this);
}

ModularItem.prototype = Object.EMPTY("[object ModularItem]");

ModularItem.prototype.field = function(name){
    var found = this.fields.whose({name: name});
    if(found.length > 0){
        return found[0];
    }else{
        return undefined
    }
};

ModularItem.prototype.regroup = function(){
    if(this.reference.isValid == false){
       var group = app.activeDocument.groups.add(this.pageItems, this.pageItems[0].itemLayer, LocationOptions.AT_BEGINNING)
       var typedef = this.definition;
       app.activeDocument.modules[this.id] = new ModularItem(group, typedef);
    }
}

ModularItem.prototype.select = function(options){
    app.activeDocument.select(this.reference, (options | SelectionOptions.ADD_TO));
    return app.activeDocument.selection
}
