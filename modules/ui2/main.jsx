function UIComponent(type) {
    this.type = type || "dialog";
    UIComponent.constructors[this.type].call(this);
    this.groups = [];
    this.data = [];
    //this.results = [];

};

UIComponent.constructors = require.local("ui2/constructors.jsx");
UIComponent.callbacks = require.local("ui2/callbacks.jsx");

UIComponent.prototype = new Object.EMPTY("UI Component");

UIComponent.prototype.add = function (type, label, text, parent) {
    var str = [type, ": ", label].join("");
    var dataObject = new Object.EMPTY(str);
    dataObject.type = type;
    dataObject.label = label;
    dataObject.text = text;
    dataObject.parent = parent;
    this.data.push(dataObject);
    UIComponent.constructors.controls.call(this, type, label, text, parent);
    if(this.data.length == this.groups.length){
        return true
    }else{
        return false
    }
};

UIComponent.prototype.addCustom = function(customFnc, data, parent){
    var str = "Custom UI Controls";
    var dataObject = new Object.EMPTY(str);
    dataObject.type = "custom";
    dataObject.fnc = customFnc;
    dataObject.data = data;
    dataObject.parent = parent;
    this.data.push(dataObject);
    UIComponent.constructors.customcontrols.call(this, customFnc, data, parent);
    if(this.data.length == this.groups.length){
        return true
    }else{
        return false
    }
}
UIComponent.prototype.show = function () {
    if(this.data.length == 1 && this.data[0].type == "custom"){
        this.window.show();
        this.results = this.groups.lastItem().results.slice();
        this.window = null;
        return this.results;
    }else{
        this.container.text = itemsCount.call(this);
        UIComponent.callbacks.initCallbacks.call(this);
        this.window.show();
        this.results = this.groups.map(function(e){
            return e.control.text
        });
        this.window = null;
        return this.results;
    }
}

function itemsCount(){
    var gl = this.groups.length;
    if(gl == 1){
        return "1 PageItem: "
    }else{
        return gl + " PageItems: "
    }
}

module.exports.UIComponent = UIComponent;

