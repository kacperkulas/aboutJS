
/**
 * IIFE zawierające polyfille do natywnych obiektów. 
 * @see "Monkey-Patching" :)
 * @returns {}
 * 
 */


module.exports = function () {

  var _g = $.global;

  _g.variable = function variable(v, thisArg) {
    if (typeof thisArg === "undefined") { thisArg = this }
    if (typeof v === "undefined") {
      return undefined
    }
    for (var k in thisArg) {
      if (thisArg[k] === v) { return k }
    }
    return undefined
  }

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

  _g.Array.prototype.nonEmpty = function () {
    var _a = this;
    for (var i = _a.length - 1; i >= 0; i--) {
      if (_a[i] == undefined || _a[i] == null || _a[i] == NaN || _a[i] == "") {
        _a.remove(i);
        continue;
      }
    }
    return _a;
  }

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

  _g.Array.prototype.flatten = function () {
    var ret = [];
    for (var i = 0; i < this.length; i++) {
      if (this[i] instanceof Array) {
        ret = ret.concat(Array.prototype.flatten.call(this[i]));
      } else {
        ret.push(this[i]);
      }
    }
    return ret;
  }

  _g.Array.prototype.get = function (key, flag) {
    if (key instanceof String == false) {
      return undefined;
    };
    var result = [];
    var test = Object.assign(new Array, this);
    for (var i = 0; i < test.length; i++) {
      result.push(Object.prototype.getValue.call(test[i], key));
    };
    if (flag == true) {
      for (var i = result.length - 1; i >= 0; i--) {
        if (result[i] == null) {
          result = result.remove(i);
        }
      }
    }
    $.writeln(test, "\n\n", result);
    return result
  }

  _g.Array.prototype.firstItem = function () {
    return this[0];
  };

  _g.Array.prototype.lastItem = function () {
    return this[this.length - 1];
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

  _g.Object.prototype.setPrototypeOf = function setPrototypeOf(prototype, thisArg) {
    var _this = thisArg || this;
    _this.__proto__ = prototype;
    return _this;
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

  _g.Object.data = function (object) {
    var keys = Object.keys(object);
    var values = Object.values(object);
    var results = [];
    for (var i = 0; i < keys.length; i++) {
      results.push(keys[i] + " : " + values[i]);
    };
    return results.join("\n");
  };

  _g.Object.EMPTY = function (name) {
    var _name = (name || "[object EmptyObject]");
    Object.prototype.setPrototypeOf.call(this, aboutJS.utils.emptyObject(_name));
    this.__class__ = "Object"
  }

  ///////////////////////////////////////////// PROTOTYPE /////////////////////////////////////////////////////

  function Class() {
    this.__class = String(arguments[0]).toSentenceCase();
    var _cBody = 'return function %1(){};'
    var _constructor = $.global[this.__class] = Function(_cBody.replace("%1", this.__class))();
    _constructor.__type__ = this.constructor.__type__;
    _constructor.__class = this.__class;
    _constructor.prototype.__proto__ = this.constructor.prototype;
    _constructor.prototype.constructor = $.global[this.__class];
    _constructor.prototype.toString = function () {
      return "[" + (_constructor.__type__).toLowerCase() + " " + _constructor.__class + "]";
    };
    return _constructor
  };
  Class.__type__ = "Class";
  Class.prototype.__proto__ = null;
  Class.prototype.constructor = Class;
  Class.prototype.toString = function () {
    return "[" + (this.constructor.__type__).toLowerCase() + " " + this.__class + "]";
  }

  //Instances of new class


  Class.extends = function (superclass) {
    var _constructor = $.global
    var _prototype = this.prototype.constructor.call(null, this.__proto__);
  }

  ///////////////////////////////////////////// math /////////////////////////////////////////////////////

  _g.Math.neg = function (a) {
    return (a == 0) ? 0 : -1 * a;
  }

  _g.Math.absDelta = function (a, b) {
    return Math.abs(Math.abs(a) - Math.abs(b));
  };

  ///////////////////////////////////////////// STRING /////////////////////////////////////////////////////

  _g.String.prototype.includes = function (value) {
    return (this.indexOf(value) !== -1);
  };

  _g.String.prototype.remove = function () {
    var replacements = Object.values(arguments);
    var string = this;
    replacements.forEach(function (e) {
      string = string.replace(RegExp(e, "gm"), "");
    })
    return string;
  };

  _g.String.prototype.toSentenceCase = function () {
    var s = this.split(". ");
    var r = [];
    for (var i = 0; i < s.length; i++) {
      var line = s[i];
      var done = line.charAt(0).toUpperCase() + line.substring(1).toLowerCase();
      r.push(done);
    }
    return r.join(". ");
  }

  _g.String.prototype.toTitleCase = function () {
    var s = this.split(" ");
    var r = [];
    for (var i = 0; i < s.length; i++) {
      var line = s[i];
      var done = line.charAt(0).toUpperCase() + line.substring(1).toLowerCase();
      r.push(done);
    }
    return r.join(" ");
  }

  _g.String.prototype.toUnicode = function () {
    return this.toSource().substring(this.toSource().indexOf("\"") + 1, this.toSource().lastIndexOf("\""));
  }

  _g.String.prototype.words = function () {
    return this.match(/\b\w+?\b/gmi);
  }

  _g.String.prototype.sentences = function () {
    return this.split(". ");
  }

  _g.String.prototype.lines = function () {
    return this.replace(/\r/gm, "\n").split("\n");
  };

  _g.String.prototype.paragraphs = function () {
    return this.split("\r");
  }

  _g.String.prototype.pad = function (side, to, using) {
    var _to = (typeof to == "string") ? to.length : to;
    var _using = (typeof using == "undefined") ? " " : using;
    var _side = (typeof side == "string") ? side : ((typeof side == "number" && side < 0) ? "l" : "r");
    var _deltaL = Math.absDelta(this.length, _to);
    if (this.length > _to) {
      return //tutaj wolac trim()
    } else if (this.length == _to) {
      return this
    } else {
      var padding = new Array(_deltaL + 1).join(_using);
      if (_side.toLowerCase().charAt(0) == "l") {
        var _string = padding + this;
      } else {
        var _string = this + padding;
      }
      return _string;
    }
  };





  _g.String.EMPTY = "\u200B";
  _g.String.CIRCLE = "\u25CF";
  _g.String.TRIANGLE_RIGHT = "\u25B6";
  _g.String.TRIANGLE_LEFT = "\u25C0";
  _g.String.SQUARE = "\u25A0";
  _g.String.RECTANGLE = "\u25AE";
  _g.String.SHADE1 = "\u2591";
  _g.String.SHADE2 = "\u2592";
  _g.String.SHADE3 = "\u2593";
  _g.String.SHADE4 = "\u2588";



}();

