
/**
 * IIFE containing polyfills and shims for native objects. Not callable!
 * @returns {}
 */
module.exports = function () {

  var _g = $.global;

  /////////////////////////////////////////////   ARRAY   //////////////////////////////////////////////////////

  Array.prototype.map = function (callback, thisArg) {
    if (!typeof callback == "function") { throw new Error("TypeError - Callback is not a function!") };
    if (typeof thisArg === "undefined") { thisArg = this }
    var retVal = [];
    for (var i = 0; i < thisArg.length; i++) {
      var value = callback(thisArg[i], i, thisArg); retVal[i] = value;
    }
    return retVal;
  };

  Array.prototype.forEach = function (callback, thisArg) {
    if (!typeof callback == "function") { throw new Error("TypeError - Callback is not a function!") };
    if (typeof thisArg === "undefined") { thisArg = this }
    for (var i = 0; i < thisArg.length; i++) {
      var value = callback(thisArg[i], i, thisArg);
      if (value === undefined) { thisArg[i] = thisArg[i] } else { thisArg[i] = value }
    };
  };

  Array.prototype.includes = function (value) {
    for (var i = 0; i < this.length; i++) {
      if (this[i] == value) { return true; }
    }
    return false;
  };

  Array.prototype.unique = function () {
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

  Array.prototype.remove = function (from, to) {
    var rest = this.slice((to || from) + 1 || this.length);
    this.length = from < 0 ? this.length + from : from;
    return this.push.apply(this, rest);
  };

  Array.prototype.indexOf = function (element) {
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

  Object.prototype.setPrototypeOf = function setPrototypeOf(object, proto) {
    object.__proto__ = proto;
    return object;
  };

  Object.prototype.setProperty = function (property, value) {
    switch (this.hasOwnProperty(property)) {
      case true: return this[property] = value;
      default: return undefined;
    }
  };

  Object.prototype.getValue = function (property) {
    switch (this.hasOwnProperty(property)) {
      case true: return this[property];
      default: return null;
    }
  };

  Object.keys = function (object) {
    var _keys = [];
    for (p in object) { if (object.hasOwnProperty(p)) { _keys.push(p) } };
    return _keys;
  };

  Object.values = function (object) {
    var _vals = [];
    for (p in object) { if (object.hasOwnProperty(p)) { _vals.push(object[p]) } };
    return _vals;
  };

  Object.entries = function (object) {
    var _entrs = [];
    for (p in object) { if (object.hasOwnProperty(p)) { _entrs.push([p, object[p]]) } };
    return _entrs;
  };

  Object.assign = function (target) {
    for (var i = 1; i < arguments.length; i++) {
      for (p in arguments[i]) {
        if (arguments[i].hasOwnProperty(p)) { target[p] = arguments[i][p] }
      }
    }
    return target
  };

  Object.create = function (prototype) {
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
            if (arguments[i].hasOwnProperty(p)) { _creature[p] = arguments[i][p] };
          }
        }
        break
    }
    return _creature;
  }

  Object.getEmpty = function (name) {
    var obj = {};
    obj.__proto__ = null;
    obj.constructor = null;
    obj.valueOf = function () {
      return "[object " + name + "]";
    };
    delete obj.constructor;
    delete obj.__proto__;
    return obj;
  };

  ///////////////////////////////////////////// STRING /////////////////////////////////////////////////////

  String.prototype.includes = function (value) {
    return (this.indexOf(value) !== -1);
  };

  String.prototype.remove = function (value) {
    return this.replace(new RegExp(value, "gm"), "");
  };



}();

