function Reference(objectSpecifier, getterAccessor, setterAccessor) {
    this.referenceObject = objectSpecifier;
    this.getterAccessor = getterAccessor.split(".");
    this.getterKey = this.getterAccessor.pop();
    this.setterAccessor = setterAccessor.split(".");
    this.setterKey = this.setterAccessor.pop();

    this.getterAccessor = this.getterAccessor.join(".");
    this.setterAccessor = this.setterAccessor.join(".");
};

Reference.create = function (object, getterAccessor, setterAccessor) {
    if(!(typeof object === "string" && object.charAt(0)==="/")){
        object = object.toSpecifier();
    }
    return new Reference(object, getterAccessor, setterAccessor);    
};

Reference.specify = function(objectSpecifier, getterAccessor, setterAccessor){
    return new Reference(objectSpecifier, getterAccessor, setterAccessor);
}


Reference.prototype.__proto__ = null;
Reference.prototype.valueOf = function () {return String(this.resolveGetter().constructor.name+"."+this.getterKey)};

Reference.prototype.resolveObject = function(){
    try{
        return resolve(this.referenceObject)
    }catch(e){
        
    }
    
};

Reference.prototype.resolveGetter = function(){
    var _resolved = this.resolveObject();
    var _getterChain = this.getterAccessor;

    if(_getterChain == ""){return _resolved};

    _getterChain.split(".").forEach(function(e){
            _resolved = _resolved[e];
        });
    return _resolved;
};

Reference.prototype.resolveSetter = function(){
    var _resolved = this.resolveObject();
    var _setterChain = this.setterAccessor;

    if(_setterChain == ""){return _resolved};

    _setterChain.split(".").forEach(function(e){
            _resolved = _resolved[e];
        });
    return _resolved;
};

Reference.prototype.getValue = function(){
    var _getter = this.resolveGetter();
    return _getter[this.getterKey];
};

Reference.prototype.setValue = function(value){
    var _initialValue = this.getValue();
    var _setter = this.resolveSetter();
    switch(typeof _setter[this.setterKey]){
        case "function":
            _setter[this.setterKey](value);
            break;
        case "number":
        case "string":
        case "boolean":
            _setter[this.setterKey] = value;
            break;
    };

    var _returnValue = this.getValue();

    if(_initialValue === _returnValue){return false}else{return true};
}

module.exports.ReferenceConstructor = Reference;

module.exports.defaultAccessors = {
    TextFrame: {getter:"contents", setter:"contents"},
    Image: {getter:"itemLink.linkResourceURI", setter:"itemLink.relink"},
    Rectangle: {getter:"itemLink.linkResourceURI", setter:"itemLink.relink"}
};

