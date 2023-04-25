
module.exports.main = function(){

    var _g = $.global;

    /////////////////////////////////////////////   ARRAY   //////////////////////////////////////////////////////
    
    _g.Array.prototype.map = function (callback, thisArg) {
      if (!typeof callback == "function") { throw new Error("TypeError - Callback is not a function!") };
      var thisArg = thisArg || this;
    
      var retVal = [];
      for (var a = 0; a < thisArg.length; a++) {
        retVal[a] = thisArg[a];
      };
    
      for (var i = 0; i < retVal.length; i++) {
        retVal[i] = callback(retVal[i], i, thisArg);
      }
      return retVal;
    };
    
    _g.Array.prototype.forEach = function (callback, thisArg) {
      if (!typeof callback == "function") { throw new Error("TypeError - Callback is not a function!") };
      var _thisArg = this || thisArg;
      for (var i = 0; i < _thisArg.length; i++) {
        _thisArg[i] = callback(_thisArg[i], i, thisArg);
      };
      return _thisArg;
    };
    
    _g.Array.prototype.includes = function (value) {
      for (var i = 0; i < this.length; i++) {
        if (this[i] == value) {
          return true;
        }
      }
      return false;
    };
    
    _g.Array.prototype.unique = function () {
      var result = new Array();
      for (var i = 0; i < this.length; i++) {
        var present = false;
        for (var a = 0; a < result.length; a++) {
          if (this[i] === result[a]) {
            present = true;
            break;
          };
        }
        if (present) {
          continue;
        }
        result.push(self[i]);
      }
      return result;
    };
    
    _g.Array.prototype.indexOf = function (element) {
      for (var i = 0; i < this.length; i++) {
        if (this[i] === element) {
          return i;
        };
      };
      return -1;
    };
    
    /////////////////////////////////////////////   OBJECT   //////////////////////////////////////////////////////
    
    _g.Object.prototype.setPrototypeOf = function setPrototypeOf(object, proto){
        object.__proto__ = proto;
        return object;
    };
    
    _g.Object.prototype.setProperty = function(property, value){
        switch(this.hasOwnProperty(property)){
            case true : return this[property] = value;     
            default : return undefined;   
        }
    };
    
    _g.Object.prototype.getValue = function(property){
        switch(this.hasOwnProperty(property)){
            case true : return this[property];    
            default : return null;   
        }
    };
    
    _g.Object.getEmpty = function (name){
        var obj = {};
        obj.__proto__ = null;
        obj.constructor = null;
        obj.valueOf = function (){
            return "[object " + name + "]";
        };
        delete obj.constructor;
        delete obj.__proto__;
        return obj;
    };
    


};

