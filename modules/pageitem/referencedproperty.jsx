
var Reference = aboutJS.require("pageitem/reference.jsx").ReferenceConstructor;


function ReferencedProperty(referenceObject, getter, setter, type, mutator) {
    this.reference = Reference.create(referenceObject, getter, setter);
    this.type = type;
    this.value = this.valueOf();
    this.mutator = mutator;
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

module.exports.ReferencedProperty = ReferencedProperty;

function SpecifiedProperty(referenceObject, getter, setter, type, mutator) {
    this.reference = Reference.specify(referenceObject, getter, setter);
    this.type = type;
    this.value = this.valueOf();
    this.mutator = mutator;
};

SpecifiedProperty.prototype = ReferencedProperty.prototype;
SpecifiedProperty.prototype.valueOf = function(){
    var _value;
    try{
        _value = this.reference.getValue();
    }catch(e){
        _value = undefined;
    };
    return _value;
}

module.exports.SpecifiedProperty = SpecifiedProperty;

try {
    a.require("pageitem/reference.jsx")
} catch (error) {
    var eerror = error
}