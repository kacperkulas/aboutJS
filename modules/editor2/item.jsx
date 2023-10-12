function EditorItem(pageitem){
    var _item = this;
    this.pageitem = pageitem;
    this.name = pageitem.name;
    this.children = [];
    this.ui = [];

    if(typeof this.pageitem.pageItems == "undefined" || this.pageitem.pageItems.length == 0){
        var field = new EditorField(pageitem, undefined, this.pageitem);
        field.parent = this;
        this.children.push(field);
        this.ui.push(field.ui);
    }else{
        this.pageitem.pageItems.everyItem().getElements().forEach(function(e){
            var field = new EditorField(e, undefined, _item.pageitem);
            field.parent = _item;
            _item.children.push(field);
            _item.ui.push(field.ui);
        });
    }

    this.contents = this.children.map(function(e){
        return e.get();
    });
};

EditorItem.prototype = new Object.EMPTY("EditorItem");
EditorItem.prototype.toString = function(){
    return "[EditorItem:" + this.pageitem.toString().remove("[","object","]") + "]";
}
EditorItem.prototype.parse = function(process){
    
}

function EditorField(pageitem, process, group){
    if(pageitem instanceof String){
        this.reference = group.pageItems.itemByName(pageitem);
    }else{
        this.reference = pageitem;
    }
    this.parent = null;
    this.process =  _load(this.reference.name)
    if(this.process == null && typeof process != "undefined"){
        this.process = _load(process);
    }
    this.ui = this.process.ui;
    this.contents = this.process.get.call(this.reference);
    this.ui.text = this.contents;
}

EditorField.prototype = new Object.EMPTY("EditorField");
EditorField.prototype.toString = function(){
    return this.reference.constructor.name + ":" + this.reference.name
}
EditorField.prototype.get = function(){
    var value = this.process.get.call(this.reference);
    this.ui.text = value;
    return value;
};
EditorField.prototype.set = function(content){
    this.process.set.call(this.reference, content);
    this.get();
};

function _load(module){
    try{
        return require.local("editor2/pageitems/"+module+".jsx");
    }catch(err){
        return null
    }
}