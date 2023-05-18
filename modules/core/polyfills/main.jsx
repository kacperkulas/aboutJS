
/**
 * IIFE zawierające polyfille do natywnych obiektów. 
 * @see "Monkey-Patching" :)
 * @returns {}
 * 
 */


module.exports = function () {

  var _g = $.global;

  /////////////////////////////////////////////   ARRAY   //////////////////////////////////////////////////////

  _g.Array.prototype.map = function (callback, thisArg) {
    if (!typeof callback == "function") { throw new Error("TypeError - Callback is not a function!") };
    if (typeof thisArg === "undefined") { thisArg = this }
    var retVal = [];
    for (var i = 0; i < thisArg.length; i++) {
      var value = callback(thisArg[i], i, thisArg); retVal[i] = value;
    }
    return retVal;
  };

  _g.Array.prototype.forEach = function (callback, thisArg) {
    if (!typeof callback == "function") { throw new Error("TypeError - Callback is not a function!") };
    if (typeof thisArg === "undefined") { thisArg = this }
    for (var i = 0; i < thisArg.length; i++) {
      var value = callback(thisArg[i], i, thisArg);
      if (value === undefined) { thisArg[i] = thisArg[i] } else { thisArg[i] = value }
    };
  };

  _g.Array.prototype.includes = function (value) {
    for (var i = 0; i < this.length; i++) {
      if (this[i] == value) { return true; }
    }
    return false;
  };

  _g.Array.prototype.unique = function () {
    var _result = []; var has = false;
    for (var i = 0; i < this.length; i++) {
      var _curr = this[i];
      for (var r = 0; r <= _result.length; r++) {
        if (_result[r] === _curr) { has = true; }
      }
      if (has == false) { _result.push(_curr); continue };
      has = false;
    };
    return _result;
  };

  _g.Array.prototype.remove = function (from, to) {
    var rest = this.slice((to || from) + 1 || this.length);
    this.length = from < 0 ? this.length + from : from;
    return this.push.apply(this, rest);
  };

  _g.Array.prototype.indexOf = function (element) {
    for (var i = 0; i < this.length; i++) {
      if (this[i] === element) {
        return i;
      };
    };
    return -1;
  };

  _g.Array.prototype.whose = function F(/*obj|fct*/condition)
  //--------------------------------------
  // Note: support nested objs (see Example 1 below)
  {
    // Default test function (cached)
    // ---
    F.OBJ_TEST || (F.OBJ_TEST = function T(t, o) {
      var r = 1,
        k;

      for (k in o) {
        if (!o.hasOwnProperty(k)) continue;
        r = ('object' == typeof o[k]) ?
          T(t[k], o[k]) :
          +(t[k] == o[k]);
        if (!r) break;
      }
      return r;
    });

    // Vars
    // ---
    var fCond = 'function' == typeof condition || (condition instanceof Function),
      oCond = fCond ? undefined : condition,
      n = this.length,
      z = 0,
      i;

    // Do we use the default function?
    // ---
    fCond = fCond ? condition : F.OBJ_TEST;

    // Processing...
    // ---
    for (i = 0; i < n; ++i)
      fCond(this[i], oCond) && (this[z++] = this[i]);

    this.length = z;
    fCond = oCond = null;

    // Will allow compound calls :-)
    // ---
    return this;
  };



  /////////////////////////////////////////////   OBJECT   //////////////////////////////////////////////////////

  _g.Object.prototype.setPrototypeOf = function setPrototypeOf(object, proto) {
    object.__proto__ = proto;
    return object;
  };

  _g.Object.prototype.setProperty = function (property, value) {
    switch (this.hasOwnProperty(property)) {
      case true: return this[property] = value;
      default: return undefined;
    }
  };

  _g.Object.prototype.getValue = function (property) {
    switch (this.hasOwnProperty(property)) {
      case true: return this[property];
      default: return null;
    }
  };

  _g.Object.keys = function (object) {
    var _keys = [];
    for (p in object) { if (Object.prototype.hasOwnProperty.call(object, p)) { _keys.push(p) } };
    return _keys;
  };

  _g.Object.values = function (object) {
    var _vals = [];
    for (p in object) { if (Object.prototype.hasOwnProperty.call(object, p)) { _vals.push(object[p]) } };
    return _vals;
  };

  _g.Object.entries = function (object) {
    var _entrs = [];
    for (p in object) { if (Object.prototype.hasOwnProperty.call(object, p)) { _entrs.push([p, object[p]]) } };
    return _entrs;
  };

  _g.Object.assign = function (target) {
    for (var i = 1; i < arguments.length; i++) {
      for (p in arguments[i]) {
        if (Object.prototype.hasOwnProperty.call(arguments[i], p)) { target[p] = arguments[i][p] }
      }
    }
    return target
  };

  _g.Object.create = function (prototype) {
    var _creature = { __proto__: prototype };
    switch (prototype) {
      case null:
        for (var i = 1; i < arguments.length; i++) {
          for (p in arguments[i]) {
            _creature[p] = arguments[i][p];
          }
        };
        break;
      default:
        for (var i = 1; i < arguments.length; i++) {
          for (p in arguments[i]) {
            if (Object.prototype.hasOwnProperty.call(arguments[i], p)) { _creature[p] = arguments[i][p] };
          }
        }
        break
    }
    return _creature;
  }

  ///////////////////////////////////////////// STRING /////////////////////////////////////////////////////

  _g.String.prototype.includes = function (value) {
    return (this.indexOf(value) !== -1);
  };

  _g.String.prototype.remove = function (value) {
    return this.replace(new RegExp(value, "gm"), "");
  };

  

  
  _g.String.EMPTY = "\u200B";



}();

