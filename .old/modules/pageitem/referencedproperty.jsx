
var Reference = aboutJS.require("pageitem/reference.jsx").ReferenceConstructor;


function ReferencedProperty(objectSpecifier, mutator, stringifier){
    this.reference = new Reference(objectSpecifier);
    this.mutator = mutator,
    this.stringifier = stringifier
};

ReferencedProperty.prototype.__proto__ = null;
ReferencedProperty.prototype.valueOf = function () {return this.value = this.reference.getValue()};

ReferencedProperty.prototype["<<"] = function (arg) { //set value, arg = value
    var _v;
    if(typeof this.mutator === "function"){
       _v = this.mutator(arg);
    }else{
        _v = arg;
    }    
    this.reference.setValue(_v);
    return this.valueOf();
};

ReferencedProperty.prototype["+"] = function(arg){
    var _v;
    if(typeof this.mutator === "function"){
       _v = this.mutator(arg);
    }else{
        _v = arg;
    };
    
    var _currentValue = this.valueOf();
    this.reference.setValue(_currentValue+_v);
    return this.valueOf();
}

ReferencedProperty.prototype[">>"] = function(arg){
    return arg = this.reference.getValue();
}

ReferencedProperty.prototype["*"] = function(method, args){
    return this.reference.resolveObject()[method](args)
}

module.exports.ReferencedPropertyConstructor = ReferencedProperty;
