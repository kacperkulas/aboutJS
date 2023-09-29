function Reference(specifier) {
    if(specifier.split(":")===specifier){
        this.specifier = specifier;
        this.accessor = null;
    }else{
        this.specifier = specifier.split(":")[0],
        this.accessor = specifier.split(":")[1]
    }
}

Reference.prototype.__proto__ = null;

Reference.prototype.valueOf = function () {
   if(this.accessor === null){
    return $.global.resolve(this.specifier).toString();
   }else{
    return this.accessor + " of " + $.global.resolve(this.specifier).constructor.name;
   }
};

Reference.prototype.getValue = function(){
    try{
        var _value = $.global.resolve(this.specifier);
        if(this.accessor !== null){
            return _value[this.accessor];
        }else{
            return _value;
        }
    }catch(err){
        return "Object is not valid yet!"
    }
}

Reference.prototype.setValue = function (value) {
    try {
       var _value = $.global.resolve(this.specifier);
       if(typeof _value[this.accessor] === "function"){
        return _value[this.accessor](value);
       }else{
        return _value[this.accessor] = value;
       }
    } catch (error) {
        return $.writeln("Cannot assign value to setter - PageItem is not valid yet.")
    }
};

Reference.prototype.resolveObject = function(){
    return $.global.resolve(this.specifier);
}

module.exports.ReferenceConstructor = Reference;