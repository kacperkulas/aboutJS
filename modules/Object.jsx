Object.prototype.setPrototypeOf = function setPrototypeOf(object, proto){
    object.__proto__ = proto;
    return object;
};

Object.prototype.setProperty = function(property, value){
    switch(this.hasOwnProperty(property)){
        case true : return this[property] = value;     
        default : return undefined;   
    }
};

Object.prototype.getValue = function(property){
    switch(this.hasOwnProperty(property)){
        case true : return this[property];    
        default : return null;   
    }
};