aboutJS.require("polyfills");

var __errors = {
    notAnInstance: { name: "ReferenceError", message: "Undefined reference object!\n" },
    undefinedValue: { name: "ReferenceError", message: "Undefined value of referenced object!\n" },
    undefinedAccessor: { name: "ReferenceError", message: "Object accessor property does not exist!\n" }
}

var __adobeTypes = $.dictionary.getClasses();

var __accessors = {
    TextFrame: {getter:"contents", setter:"contents"},
    Image: {getter:"itemLink.linkResourceURI", setter:"itemLink.reinitLink"}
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


function Reference() {};

Reference.create = function (object, accessors) {
    var _referenceSpecifier = object.toSpecifier() + ":" + accessors.getter + ":" + accessors.setter;
    var _refInstance = new Reference;
    _refInstance.valueOf = function () { return _referenceSpecifier };
    return _refInstance;
}


Reference.prototype.__proto__ = null;

Reference.prototype.resolveValue = function () {
    var _baseSpecifier, _getterAccessorChain, _resolved, _error;
    _baseSpecifier = this.valueOf().split(":")[0];
    _getterAccessorChain = this.valueOf().split(":")[1];
    if (_getterAccessorChain.indexOf(".") != -1) {
        _getterAccessorChain = _getterAccessorChain.split(".");
    } else {
        _getterAccessorChain = [_getterAccessorChain];
    };

    try {
        _resolved = $.global.resolve(_baseSpecifier);
    } catch (error) {
        _error = Object.assign(new Error, __errors.notAnInstance);
        throw _error
    }

    _getterAccessorChain.forEach(function (e, i) {
        try {
            _resolved = _resolved[e];
            if (typeof _resolved === "undefined") {
                _error = Object.assign(new Error, __errors.undefinedValue);
                _error.message += "property " + e + " of " + _resolved.toString() + " evaluates to undefined.\nAccessor stack: " + _getterAccessorChain.slice(0, i).join(".");
                throw _error;
            }
        } catch (error) {
            if (error.message.indexOf(__errors.undefinedValue.message) != -1) { throw error };
            _error = Object.assign(new Error, __errors.undefinedAccessor);
            _error.message += "property " + e + " of " + _resolved.toString() + " is undefined.\nAccessor stack: " + _getterAccessorChain.slice(0, i).join(".");
            throw _error;
        }
    });

    return _resolved;
}

Reference.prototype.assignValue = function (value, valueMutator) {
    var _referenceSpecifier, _setterAccessorChain, _lastAccessor, _resolvedObj, _value;
    _referenceSpecifier = this.valueOf().split(":");
    _setterAccessorChain = _referenceSpecifier.pop();
    _referenceSpecifier = _referenceSpecifier[0];
    _setterAccessorChain = _setterAccessorChain.split(".");
    _lastAccessor = _setterAccessorChain.pop();
    _referenceSpecifier+=":"+_setterAccessorChain.join(".");

    if(valueMutator !== undefined && typeof valueMutator === "function"){
        _value = valueMutator(value);
    }else{
        _value = value;
    }

    _resolvedObj = this.resolveValue(_referenceSpecifier);
    if(typeof _resolvedObj[_lastAccessor] === "function"){
        return _resolvedObj[_lastAccessor](_value);
    }else{
        return _resolvedObj[_lastAccessor] = _value;
    };
}



function ReferencedProperty(name, reference) {
    
    if (reference instanceof Reference) {
        this.reference = reference
    } else if (reference.constructor == Array) {
        this.reference = Reference.create(reference[0], reference[1]);
        this.reference.type = reference[0].constructor.name;
        this.reference.accessor = reference[1];
    } else {
        this.reference = Reference.create(reference, __accessors[reference.constructor.name]);
        this.reference.type = reference.constructor.name;
        this.reference.accessors = __accessors[reference.constructor.name]
    }
    this.value = this.reference.resolveValue();

    if(typeof __mutators[this.reference.type] !== "undefined"){
        this.mutator = __mutators[this.reference.type];
    }else{
        this.mutator = null;
    };

    this.name = name || this.reference.type;
}

ReferencedProperty.prototype.__proto__ = null;
ReferencedProperty.prototype.valueOf = function () { return this.value }
ReferencedProperty.prototype.toString = function () { if (this.value === undefined) { return "undefined ReferencedProperty" } else { return toPunctuation(this.value) } };

ReferencedProperty.prototype["<<"] = function (arg) {
    if(this.mutator !== null){
        this.value = this.mutator(arg);
    }else{
        this.value = arg;
    }    
    this.reference.assignValue(this.value);
    return this.valueOf();
}

ReferencedProperty.prototype["+"] = function (arg) {
    this.value += new String(arg);
    this.reference.assign(this.value);
    return this.value;
};

ReferencedProperty.prototype["-"] = function (arg) {
    this.value = this.value.replace(RegExp(arg, "gm"), "");
    this.reference.assign(this.value);
    return this.value;
};






function AboutItem(reference) {
    var _self = this;
    if (__adobeTypes.includes(reference.constructor.name) && typeof reference.allPageItems !== "undefined") {
        var _refitems = reference.allPageItems;
        var _items = [];
        _refitems.forEach(function (e) {
            if (typeof __accessors[e.constructor.name] !== "undefined") {
                _items.push(e);
            }
        });
        _items.forEach(function (e) {
            var _itemName = e.name,
                _itemRef = e;
            _self[_itemName] = new ReferencedProperty(_itemName, e);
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


