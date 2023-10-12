function UIComponent(type) {
    this.type = type || "dialog";
    this.window = undefined;
    this.container = undefined;
    this.groups = [];
    this.ready = false;
    this.data = [];
    this.results = [];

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
    return this.data.push(dataObject);
};
UIComponent.prototype.show = function () {
    var self = this;
    this.init();
    var code = this.window.show();
    // var count = this.container.children.length - 1
    // var arr = Array(count);
    // this.results = arr.map(function (e, i) {
    //     var cg = "Group" + i;
    //     return self.container[cg].control.text;
    // })
    this.window = null;
    return this.results;
}

UIComponent.prototype.init = function () {
    var self = this;
    this.window = undefined;
    this.results = [];
    this.container = undefined;
    this.ready = false;
    UIComponent.constructors[this.type].call(this);
    this.data.forEach(function (e) {
        UIComponent.constructors.controls.call(self, e.type, e.label, e.text, e.parent);
    })
    this.container.text = this.data.length + (this.data.length == 1) ? " PageItem:" : " PageItems:";
    UIComponent.callbacks.initCallbacks.call(this);
}


module.exports.UIComponent = UIComponent;

