function Field(pageitem, properties) {
    this.reference = pageitem
    this.properties = this.loadSchema(properties);
    this.value = this.get();
};

Field.propertiesTemplate = {
    name: "",
    value: "",
    set: {
        key: "",
        address: "",
    },
    get: {
        key: "",
        address: "",
    },
};

Field.prototype = Object.EMPTY("[object Field]")

Field.prototype.set = function (value) {
    var setterReferenceSpec = this.reference.toSpecifier() + this.properties.set.address;
    var setterReference = $.resolve(setterReferenceSpec);
    if(typeof this.properties.set.key == "undefined" && typeof this.properties.set.modifier != "undefined"){
        var fnc = require.local(this.properties.set.methods)[this.properties.set.modifier];
        return fnc.call(setterReference, value);
    }

    if (typeof this.properties.set.modifier != "undefined") {
        var fnc = require.local(this.properties.set.methods)[this.properties.set.modifier];
        value = fnc(value);
    }
    if (!!setterReference && setterReference.isValid) {
        if (typeof setterReference[this.properties.set.key] == "function") {
            setterReference[this.properties.set.key](value);
        } else {
            setterReference[this.properties.set.key] = value;
        }
        return true
    } else {
        return false
    }
}

Field.prototype.get = function (modifier) {

    var setterReferenceSpec = this.reference.toSpecifier() + this.properties.get.address;
    var setterReference = $.resolve(setterReferenceSpec);
    if (!!setterReference && setterReference.isValid) {
        var value = setterReference[this.properties.get.key];
        if (typeof this.properties.get.modifier != "undefined") {
            var fnc = require.local(this.properties.get.methods)[this.properties.get.modifier];
            value = fnc(value);
        }
        return value
    }

}

Field.prototype.loadSchema = function (path) {

    var props = (typeof path == "string") ? require.local(path) : ((typeof path == "object") ? path : null);
    if (!!props == false) {
        throw Error("ReferenceError: could not parse properties of Field instance.")
    } else {
        var returnObj = new Object.EMPTY("Field properties")
        for (var p in props) {
            if (Object.prototype.hasOwnProperty.call(Object.prototype, p)) { continue } else {
                returnObj[p] = props[p]
            }
        }
        return returnObj;
    }
}

Field.prototype.toSpecifier = function () {
    var objSpec = this.reference.toSpecifier() + this.address;
    var resolvable = true;
    try {
        $.resolve(objSpec)
    } catch (err) {
        resolvable = false
    }
    if (resolvable) {
        return objSpec
    } else {
        throw Error("ReferenceError: Invalid object specifier: " + objSpec + "\n@ field: " + this.name + ":" + this.properties.key + " of " + this.reference)
    }
}

module.exports = Field;