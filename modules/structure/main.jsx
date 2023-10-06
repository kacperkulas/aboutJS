var selection = require("selection");


function Structure(){
    
}

function StructureConstructor(reference, modulefile){
    if(!(this instanceof Structure)){
        StructureType.call(this);
        this.creator = app.userAdobeId.split("@")[0];
    }

    if(typeof reference["isValid"] != "undefined" && reference.isValid == true){
        this.reference = reference;
        if(selection.firstItem !== this.reference){
            app.select.call(this.reference);
        }
        this.items = selection.items;

    }else{
        this.reference = null;
    };

    this.name = (this.reference.name || this.reference.constructor.name);


    var asgn = require.local(modulefile);
    Object.assign(this, asgn);


}

function StructureType(){
    this.reference;
    this.name;
    this.items;
    this.data;
    this.creator;
    this.contents;
    this.ui = new Object.EMPTY("UI Component");
}

Structure.prototype = new Object.EMPTY();
Structure.prototype.toString = function(){
    return this.reference.constructor.name+"[@id="+this.reference.id+"]:"(typeof this.name == "undefined") ? "Structure" : this.name.toSentenceCase();
};
Structure.prototype.update = function(){

}

function getContents(item){
    var items contents;
    if(item !== selection.firstItem){
        app.select.call(item);
    }
    switch (true){
        case item instanceof Group:
            itemsselection.items.
    }
}