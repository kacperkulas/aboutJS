aboutJS.require("polyfills");

function counter(){
    return function(){return counter.cnt++}()
};
counter.cnt = 1;

var __errors = {
    notAnInstance: { name: "ReferenceError", message: "Undefined reference object!\n" },
    undefinedValue: { name: "ReferenceError", message: "Undefined value of referenced object!\n" },
    undefinedAccessor: { name: "ReferenceError", message: "Object accessor property does not exist!\n" }
}

var __adobeTypes = $.dictionary.getClasses();

var __accessors = {
    TextFrame: {getter:"contents", setter:"contents"},
    Image: {getter:"itemLink.linkResourceURI", setter:"itemLink.reinitLink"},
    Rectangle: {getter:"itemLink.linkResourceURI", setter:"itemLink.reinitLink"}
}

var __mutators = {
    Image: fotoFrameURI
}

function fotoFrameURI(name){
    return "file:/Volumes/lublin/_EUROCASH/EUROCASH%20FOTO/"+name+".tif";
}

function toPunctuation(input) {
    var replacements = [
        ["\n", "\u00AC"],
        ["\r", "\u00B6"],
        ["\x03", "\u005C"],
        [" ", "\u00B7"],
        ["\u00A0", "\u2227"]
    ]
    var displayedString = new String(input)
    replacements.forEach(function (e) {
        displayedString = displayedString.replace(RegExp(e[0], "gm"), e[1]);
    });
    displayedString += "\uFE5F"
    return displayedString;
}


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


Reference.prototype.__proto__ = null;
Reference.prototype.valueOf = function () {return String(this.resolveGetter().constructor.name+"."+this.getterKey)};

Reference.prototype.resolveObject = function(){
    return $.global.resolve(this.referenceObject);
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


function ReferencedProperty(referenceObject) {
    this.reference = Reference.create(referenceObject, __accessors[referenceObject.constructor.name].getter, __accessors[referenceObject.constructor.name].setter);
    this.type = this.reference.resolveGetter().constructor.name;
    this.value = this.valueOf();
    this.mutator = __mutators[referenceObject.constructor.name];
};

ReferencedProperty.prototype.__proto__ = null;
ReferencedProperty.prototype.valueOf = function () {return this.value = this.reference.getValue()};
ReferencedProperty.prototype.toString = function () {
    switch (this.type){
        case "TextFrame":
        case "Paragraph":
        case "Word":
        case "Story":
            return toPunctuation(this.valueOf());
        case "Image":
        case "Graphics":
        case "Rectangle":
        case "Link":
            return this.valueOf();
        default:
            return "ReferencedProperty";
    }
};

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

ReferencedProperty.prototype[">>"] = function (arg) { //get value, arg = object to assign the value
    if(typeof arg !== "undefined"){
        arg = this.valueOf();
        return arg;
    };
    return this.valueOf();
};

ReferencedProperty.prototype["*"] = function (arg) { //get referenced object, arg = object key
    if(typeof arg !== "undefined"){
     return this.reference.resolveGetter()[arg];
    };
    return this.reference.resolveGetter();
 };

ReferencedProperty.prototype["**"] = function (arg) { //get referenced object parent, arg = parent object key
   if(typeof arg !== "undefined"){
    return this.reference.resolveObject()[arg];
   };
   return this.reference.resolveObject();
};




function AboutItem(reference) {
    var _self = this;
    if (__adobeTypes.includes(reference.constructor.name) && typeof reference.allPageItems !== "undefined") {
        var _refitems = reference.allPageItems;
        var _items = [];
        var _itemNames = [];
        _refitems.forEach(function (e) {
            if (typeof __accessors[e.constructor.name] !== "undefined") {
                _items.push(e);
                _itemNames.push(e.parent.name);
            }
        });
        _items.forEach(function (e,i) {
            var itemname;
            if(e.name == ""){
                itemname = _itemNames[i]
            }
            else{
                itemname = e.name;
            }
            _self[itemname] = new ReferencedProperty(e)
        })
    }
};

AboutItem.prototype.__proto__ = null;
AboutItem.prototype.toString = function () { return "[aboutJS PageItem Interface]" };

AboutItem.prototype.items = function (index) {
    var _allItems = [];
    for (var prop in this) {
        if (Object.prototype.hasOwnProperty.call(this, prop)) {
            _allItems.push(prop);
        }
    };
    if (typeof index === "undefined") {
        return _allItems;
    } else {
        return _allItems[index];
    }
}

//FIXME - zrobić porządek w reference - nie działa assignValue - przepisać tak, żeby reference miało jawne getter, setter, specifier, resolve(base, accessor), assign()
//albo resolveGetter resolveSetter a w Reference - Reference.resolve(specifier, accessor);


// Reference.prototype.resolveValue = function () {
//     var _baseSpecifier, _getterAccessorChain, _resolved, _error;
//     _baseSpecifier = this.valueOf().split(":")[0];
//     _getterAccessorChain = this.valueOf().split(":")[1];
//     if (_getterAccessorChain.indexOf(".") != -1) {
//         _getterAccessorChain = _getterAccessorChain.split(".");
//     } else {
//         _getterAccessorChain = [_getterAccessorChain];
//     };

//     try {
//         _resolved = $.global.resolve(_baseSpecifier);
//     } catch (error) {
//         _error = Object.assign(new Error, __errors.notAnInstance);
//         throw _error
//     }

//     _getterAccessorChain.forEach(function (e, i) {
//         try {
//             _resolved = _resolved[e];
//             if (typeof _resolved === "undefined") {
//                 _error = Object.assign(new Error, __errors.undefinedValue);
//                 _error.message += "property " + e + " of " + _resolved.toString() + " evaluates to undefined.\nAccessor stack: " + _getterAccessorChain.slice(0, i).join(".");
//                 throw _error;
//             }
//         } catch (error) {
//             if (error.message.indexOf(__errors.undefinedValue.message) != -1) { throw error };
//             _error = Object.assign(new Error, __errors.undefinedAccessor);
//             _error.message += "property " + e + " of " + _resolved.toString() + " is undefined.\nAccessor stack: " + _getterAccessorChain.slice(0, i).join(".");
//             throw _error;
//         }
//     });

//     return _resolved;
// }

// Reference.prototype.assignValue = function (value, valueMutator) {
//     var _referenceSpecifier, _setterAccessorChain, _lastAccessor, _resolvedObj, _value;
//     _referenceSpecifier = this.valueOf().split(":");
//     _setterAccessorChain = _referenceSpecifier.pop();
//     _referenceSpecifier = _referenceSpecifier[0];
//     _setterAccessorChain = _setterAccessorChain.split(".");
//     _lastAccessor = _setterAccessorChain.pop();
//     _referenceSpecifier+=":"+_setterAccessorChain.join(".");
//     $.writeln([_referenceSpecifier,_setterAccessorChain,_lastAccessor].join("\n"));
//     if(typeof valueMutator === "function"){
//         _value = valueMutator(value);
//     }else{
//         _value = value;
//     }

//     _resolvedObj = this.resolveValue(_referenceSpecifier);
//     if(typeof _resolvedObj[_lastAccessor] === "function"){
//         return _resolvedObj[_lastAccessor](_value);
//     }else{
//         return _resolvedObj[_lastAccessor] = _value;
//     };
// }
