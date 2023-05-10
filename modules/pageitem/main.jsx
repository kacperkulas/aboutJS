function Property(name, reference){
    this.name = name;
    this.reference = reference[0];
    
    this.accessor = reference[1]
}

function Property(name){
    this.name = name;
    this.reference = null;
    this.accessor = null;
}

Property.createReference = function(reference, accessor){
    if(typeof reference === "object" && reference !== null){
        //TODO
    }
}

Property.prototype.__proto__ = null;
Property.toString = function(){return "[property "+this.name+"]"};

Property.prototype.getValue = function(){

    if(this.reference == null || this.accessor == null){
        var _error = new Error;
        _error.name = "ReferenceError";
        _error.message = "Property reference not set to an instance of valid PageItem!\nin: "+this.name;
        throw _error;
    };

    if(typeof this.reference[this.accessor] === "undefined"){
        var _error = new Error;
        _error.name = "ReferenceError";
        _error.message = "Undefined reference value. \n"+this.name+": "+this.accessor+" of "+this.reference.toSpecifier();
        throw _error;
    }

    return this.reference[this.accessor];
};

Property.prototype.setReference = function(reference, accessor){
    if(typeof reference[accessor] === "undefined"){
        var _error = new Error;
        _error.name = "ReferenceError";
        _error.message = "Cannot access "+accessor+" of "+reference.toSpecifier()+". - the property does not exist."
        throw _error;
        }

    this.reference = reference;
    this.accessor = accessor;
};

Property.prototype.remove = function(){
    if(typeof this.parent === "undefined"){return false};
    delete this.parent[this.name];
    return true;
};






function AboutItem(properties){
    if(typeof properties === "object" && properties !== null){
        var _props = properties;
    }else{
        var _props = null;
    };

    for(p in _props){
        if(Object.prototype.hasOwnProperty(p) === false){
            var _pName, _pRef, _pRefKey;

            this[p] = _props[p];
        }
    }

};

AboutItem.prototype.__proto__ = null;
AboutItem.prototype.toString = function(){
    if(typeof this.constructor === "undefined"){
        return "Generic aboutJS PageItem";
    }
    return "[aboutJS " + this.constructor.name + "]"; 
};


