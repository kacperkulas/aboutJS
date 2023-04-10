Object.prototype.setPrototypeOf = function setPrototypeOf(object, proto){
    object.__proto__ = proto;
    return object;
};