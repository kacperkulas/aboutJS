
/**
 * IIFE containing polyfills and shims for native objects. Not callable!
 * @returns {}
 */
module.exports = function(){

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
        var value = callback(_thisArg[i], i, thisArg);
        if (value === undefined){ continue }
        else { _thisArg[i] = value };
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

    Array.prototype.whose = function F(/*obj|fct*/condition)
//--------------------------------------
// Note: support nested objs (see Example 1 below)
{
    // Default test function (cached)
    // ---
    F.OBJ_TEST || (F.OBJ_TEST = function T(t,o)
        {
        var r = 1,
            k;
 
        for( k in o )
            {
            if( !o.hasOwnProperty(k) ) continue;
            r = ( 'object' == typeof o[k] ) ?
                T(t[k],o[k]) :
                +(t[k] == o[k]);
            if( !r ) break;
            }
        return r;
        });
 
    // Vars
    // ---
    var fCond = 'function'==typeof condition || (condition instanceof Function),
        oCond = fCond ? undefined : condition,
        n = this.length,
        z = 0,
        i;
 
    // Do we use the default function?
    // ---
    fCond = fCond ? condition : F.OBJ_TEST;
 
    // Processing...
    // ---
    for( i=0 ; i < n ; ++i )
        fCond(this[i],oCond) && (this[z++] = this[i]);
 
    this.length = z;
    fCond = oCond = null;
 
    // Will allow compound calls :-)
    // ---
    return this;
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
    


}();

