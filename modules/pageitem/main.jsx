aboutJS.require("polyfills");

var __errors = {
    notAnInstance: { name: "ReferenceError", message: "Undefined reference object!\n" },
    undefinedValue: { name: "ReferenceError", message: "Undefined value of referenced object!\n" },
    undefinedAccessor: { name: "ReferenceError", message: "Object accessor property does not exist!\n" }
}
var __adobeTypes = $.dictionary.getClasses();

var __accesors = {
    TextFrame : "contents",
    Group: "allPageItems",
    Image: "graphics" //TODO akcesory złożone!!!
}


function Reference() {
};

Reference.prototype.__proto__ = null;
Reference.prototype.resolve = function () {
    var _objSpec, _refSpec, _obj, _access;
    _refSpec = this.valueOf();
    _objSpec = _refSpec.split(":")[0];
    _access = _refSpec.split(":")[1];

    try {
        _obj = resolve(_objSpec);
    } catch (err) {
        var _file, _line, _error;
        _file = err.fileName;
        _line = err.source.split("\n")[err.line]
        _error = Object.assign(new Error, __errors.notAnInstance);
        _error.message += "offending line: " + _line + "\n";
        throw _error;
    }

    if (typeof _obj[_access] === "undefined") {
        var _error = Object.assign(new Error, __errors.undefinedAccessor);
        _error.message += "property: " + _access;
    };

    return _obj[_access];
}

Reference.prototype.assign = function (value) {
    var _refSpec = this.valueOf(),
        _obj = resolve(_refSpec.split(":")[0]),
        _access = _refSpec.split(":")[1];

    try {
        _obj[_access] = value;
        return true
    } catch (err) {
        throw err
    };
}
Reference.create = function (object, accessor) {
    var _refSpec = object.toSpecifier() + ":" + accessor;
    var _refInstance = new Reference;
    _refInstance.valueOf = function () { return _refSpec };
    return _refInstance;
}


function ReferencedProperty(name, reference) {
    this.name = name;
    if (reference instanceof Reference){
        this.reference = reference
    }else if (reference.constructor == Array){
        this.reference = Reference.create(reference[0],reference[1]);
        this.reference.__type = reference[0].constructor.name;
        this.reference.__accessor = reference[1];
    }else{
        this.reference = Reference.create(reference, __accesors[reference.constructor.name]);
        this.reference.__type = reference.constructor.name;
        this.reference.__accessor = __accesors[reference.constructor.name]
    }
    this.value = this.reference.resolve();
}

ReferencedProperty.prototype.__proto__ = null;
ReferencedProperty.prototype.valueOf = function () { return this.value }
ReferencedProperty.prototype.toString = function () { if(this.value === undefined){return "undefined ReferencedProperty"}else{return new String(this.value)}};

ReferencedProperty.prototype["<<"] = function(arg){
    this.value = arg;
    this.commit();
    return this.value;
}

ReferencedProperty.prototype["+"] = function(arg){
    this.value += new String(arg);
    this.commit();
    return this.value;
};

ReferencedProperty.prototype["-"] = function(arg){
    this.value = this.value.replace(RegExp(arg, "gm"), "");
    this.commit();
    return this.value;
}

ReferencedProperty.prototype.commit = function(){
    return this.reference.assign(this.value);
}






function AboutItem(reference) {
    var _self = this;
    if(__adobeTypes.includes(reference.constructor.name) && typeof reference.allPageItems !== "undefined"){
        var _refitems = reference.allPageItems;
        var _items = [];
        _refitems.forEach(function(e){
            if(typeof __accesors[e.constructor.name] !== "undefined"){
                _items.push(e);
            }
        });
        _items.forEach(function(e){
            var _itemName = e.name,
                _itemRef = e;
            _self[_itemName] = new ReferencedProperty(_itemName, e);
        })
    }
};

AboutItem.prototype.__proto__ = null;
AboutItem.prototype.toString = function () {return "[aboutJS PageItem Interface]"};

AboutItem.prototype.items = function(index){
    var _allItems = [];
    for(var prop in this){
        if(Object.prototype.hasOwnProperty.call(this, prop)){
            _allItems.push(this[prop]);
        }
    };
    if(typeof index === "undefined"){
        return _allItems;
    }else{
        return _allItems[index];
    }
}



