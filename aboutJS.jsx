//@targetengine "aboutJS";

var __local = (function () {
    var env = (File.fs == "Windows") ? $.getenv("USERPROFILE") : $.getenv("HOME");
    var val = (File.fs == "Windows") ? "/" + env.charAt(0).toLowerCase() + env.substring(1).replace(/\:/g, "").replace(/\\/g, "/") + "/Documents/aboutJS" : $.getenv("HOME") + "/Documents/aboutJS";
    return val
}());
var __root = File(__local + "/root").resolve().fullName;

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
Array.prototype.nonEmpty = function () {
    var _a = this;
    for (var i = _a.length - 1; i >= 0; i--) {
        if (_a[i] == undefined || _a[i] == null || _a[i] == NaN || _a[i] == "") {
            _a.remove(i);
            continue;
        }
    }
    return _a;
}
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
Array.prototype.lastIndexOf = function (element) {
    var copy = this.slice();
    copy.reverse();
    var i = copy.indexOf(element);
    if (i == -1) {
        return -1
    } else {
        return (this.length - 1) - i;
    }
}
Array.prototype.flatten = function () {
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
Array.prototype.get = function (key, args) {
    var scope = this;
    return this.map(function (e) {
        if (Object.prototype.hasOwnProperty.call(e, key) == true) {
            if(typeof e[key] == "function" && args != null){
                var rtn = e[key].apply(scope, args);
                if(typeof rtn != "undefined"){
                    return rtn;
                }else{
                    return null
                }
            }
            return e[key];
        } else {
            return null
        }
    });
}
Array.prototype.getAll = function (key) {
    return this.map(function (e) {
        if (Object.prototype.hasOwnProperty.call(e, key) == true) {
            return e[key];
        } else {
            return null
        }
    }).flatten();
}
Array.prototype.firstItem = function () {
    return this[0];
};
Array.prototype.lastItem = function () {
    return this[this.length - 1];
};
Array.prototype.whose = function F(/*obj|fct*/condition) {
    F.OBJ_TEST || (F.OBJ_TEST = function T(t, o) {
        var r = 1, k;
        for (k in o) {
            if (!o.hasOwnProperty(k)) continue;
            r = ('object' == typeof o[k]) ?
                T(t[k], o[k]) :
                +(t[k] == o[k]);
            if (!r) break;
        }
        return r;
    });
    var fCond = 'function' == typeof condition || (condition instanceof Function),
        oCond = fCond ? undefined : condition,
        n = this.length,
        z = 0,
        i;
    fCond = fCond ? condition : F.OBJ_TEST;
    for (i = 0; i < n; ++i)
        fCond(this[i], oCond) && (this[z++] = this[i]);
    this.length = z;
    fCond = oCond = null;
    return this;
};

/////////////////////////////////////////////   OBJECT   //////////////////////////////////////////////////////

Object.prototype.setPrototypeOf = function setPrototypeOf(prototype, thisArg) {
    var _this = thisArg || this;
    _this.__proto__ = prototype;
    return _this;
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
    for (p in object) { if (Object.prototype.hasOwnProperty.call(object, p)) { _keys.push(p) } };
    return _keys;
};
Object.values = function (object) {
    var _vals = [];
    for (p in object) { if (Object.prototype.hasOwnProperty.call(object, p)) { _vals.push(object[p]) } };
    return _vals;
};
Object.entries = function (object) {
    var _entrs = [];
    for (p in object) { if (Object.prototype.hasOwnProperty.call(object, p)) { _entrs.push([p, object[p]]) } };
    return _entrs;
};
Object.assign = function (target) {
    for (var i = 1; i < arguments.length; i++) {
        for (p in arguments[i]) {
            if (Object.prototype.hasOwnProperty.call(arguments[i], p)) { target[p] = arguments[i][p] }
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
                    if (Object.prototype.hasOwnProperty.call(arguments[i], p)) { _creature[p] = arguments[i][p] };
                }
            }
            break
    }
    return _creature;
}
Object.data = function (object) {
    var keys = Object.keys(object);
    var values = Object.values(object);
    var results = [];
    for (var i = 0; i < keys.length; i++) {
        results.push(keys[i] + " : " + values[i]);
    };
    return results.join("\n");
};
Object.EMPTY = function (name) {
    var _name = (name || "[object EmptyObject]");
    var _obj = {};
    _obj.__proto__ = null;
    _obj.toString = function () { return _name };
    Object.prototype.setPrototypeOf.call(this, _obj);
}

///////////////////////////////////////////// Function /////////////////////////////////////////////////////

Function.prototype.bind = function () {
    var args = Array.prototype.slice.apply(arguments);
    var thisContext = args.shift();
    var bindedFunction = this;
    var boundFunction = function replaceme() {
        var newArgs = Array.prototype.slice.apply(arguments);
        bindedFunction.apply(thisContext, [args, newArgs]);
    }.toString().replace("replaceme", "bound" + bindedFunction.name.toTitleCase());
    $.writeln(boundFunction);
    return Function("args, thisContext, bindedFunction", boundFunction)(args, thisContext, bindedFunction);
}

///////////////////////////////////////////// math /////////////////////////////////////////////////////

Math.neg = function (a) {
    return (a == 0) ? 0 : -1 * a;
}

Math.absDelta = function (a, b) {
    return Math.abs(Math.abs(a) - Math.abs(b));
};

///////////////////////////////////////////// STRING /////////////////////////////////////////////////////

String.prototype.includes = function (value) {
    return (this.indexOf(value) !== -1);
};
String.prototype.remove = function () {
    var replacements = Object.values(arguments);
    var string = this;
    replacements.forEach(function (e) {
        string = string.replace(RegExp(e, "gm"), "");
    })
    return string;
};
String.prototype.toSentenceCase = function () {
    var s = this.split(". ");
    var r = [];
    for (var i = 0; i < s.length; i++) {
        var line = s[i];
        var done = line.charAt(0).toUpperCase() + line.substring(1).toLowerCase();
        r.push(done);
    }
    return r.join(". ");
}
String.prototype.toTitleCase = function () {
    var s = this.split(" ");
    var r = [];
    for (var i = 0; i < s.length; i++) {
        var line = s[i];
        var done = line.charAt(0).toUpperCase() + line.substring(1).toLowerCase();
        r.push(done);
    }
    return r.join(" ");
}
String.prototype.toUnicode = function () {
    return this.toSource().substring(this.toSource().indexOf("\"") + 1, this.toSource().lastIndexOf("\""));
}
String.prototype.words = function () {
    return this.match(/\b\w+?\b/gmi);
}
String.prototype.characters = function () {
    return Array.prototype.slice.call(this);
}
String.prototype.sentences = function () {
    return this.split(". ");
}
String.prototype.lines = function () {
    return this.replace(/\r/gm, "\n").split("\n");
};
String.prototype.paragraphs = function () {
    return this.split("\r");
}
String.prototype.pad = function (side, to, using) {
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

String.prototype.addControlChars = function () {
    return this.characters().map(function (chara) {
        if (typeof String.controlCharacters[chara] == "undefined") {
            return chara
        } else {
            return String.controlCharacters[chara]
        }
    }).join("").replace(/\u00AC\u00B6/g, "\u00AC").replace(/\u00B6\u00AC/g, "\u00B6").replace(/\u00AC\u00AC/g, "\u00AC").replace(/\u00B6\u00B6/g, "\u00B6").remove("\uFE5F") + "\uFE5F"
}

String.prototype.removeControlChars = function () {
    var _rvrscontrols = Object.entries(String.controlCharacters).map(function (e) { return e.reverse() });
    var _str = this//.toUnicode();
    _rvrscontrols.forEach(function (r) {
        _str = _str.replace(RegExp(r[0].toUnicode(), "gi"), r[1]);
    })
    return _str.slice(0,-1);
}

String.EMPTY = "\u200B";
String.CIRCLE = "\u25CF";
String.TRIANGLE_RIGHT = "\u25B6";
String.TRIANGLE_LEFT = "\u25C0";
String.SQUARE = "\u25A0";
String.RECTANGLE = "\u25AE";
String.SHADE1 = "\u2591";
String.SHADE2 = "\u2592";
String.SHADE3 = "\u2593";
String.SHADE4 = "\u2588";
String.controlCharacters = {
    "\n": "\u00AC\n",
    "\r": "\u00B6\n",
    "\x03": "\u005C",
    " ": "\u00B7",
    "\u00A0": "\u2227",
    "\uFFFC": "\u2693",
    "\u00AC\u00B6" : "\u00AC",
    "\u00B6\u00AC" : "\u00B6",
};
String.EOS = "\uFE5F";

///////////////////////(COMMONJS/NODE)///////////////////////

function Module() {
    this.id = "";
    this.index = NaN;
    this.__filename = "";
    this.__dirname = "";
    this.type = "";
    this.exports = new Object.EMPTY("API")
    // this.imports = new Object.EMPTY("Dependencies");
};

Module.prototype.__proto__ = null;
Module.prototype.toString = function () {
    return [this.__filename.split("/").pop().split(".")[0], this.__dirname.split("/").pop()].join("@");
};
// Module.prototype.log = (function () {

//     var _date = function () {
//         var D, Y, M, d, h, m, s, ms;
//         D = new Date();
//         Y = D.getFullYear();
//         M = D.getMonth() + 1;
//         d = D.getDate();
//         h = D.getHours();
//         m = D.getMinutes();
//         s = D.getSeconds();
//         ms = D.getMilliseconds();
//         (s < 10) ? s = "0" + s.toString() : s = s;
//         var result = [Y, M, d].join("/") + " " + [h, m, s].join(":") + "." + ms.toString();
//         return result
//     };

//     var messages = [];
//     var module = this.id;
//     var _msg = function () {
//         var msg = Array.prototype.slice.call(arguments, 0);
//         var _msg = [_date(), " ", msg.flatten().join(" ")];
//         this.messages.push(_msg.join(""));
//     }
//     var _err = function () {
//         var msg = Array.prototype.slice.call(arguments, 0);
//         var _msg = [_date(), "[ERROR]>", msg.flatten().join(" "), "in", module.toString()].join(" ");
//         this.messages.push(_msg);
//         throw Error([msg.flatten().join(" "), "in", module].join(" "));
//     }
//     var _log = new Object.EMPTY("debug log");
//     _log.messages = messages;
//     _log.msg = _msg;
//     _log.err = _err;

//     return _log;
// }())

function require(id) {
    return require.main(id);
}

require.paths = [
    __root + "/modules/core",
    //__root + "/scripts",
    __root + "/modules",
    __local + "/modules",
    __root
];

require.formats = [
    ".jsx",
    ".json",
    ".csv",
    ".txt",
    ".xls",
    ".indl",
    ".indd"
];

require.cache = {
    length: 0
};
require.cache.__proto__ = null;
require.cache.toString = function () { return "Modules Cache" };

require.main = function (id, mode) {
    mode = mode || 0;
    var filename = (File(id)).exists == true ? id : require.resolve(id);
    id = filename.split("/").slice(-2).join("/");
    if (typeof require.cache[id] != "undefined") {
        return require.cache[id].exports;
    }
    if (filename.constructor.name == "Array" && filename.length > 1) {
        throw Error("ResolveError: identifier \"" + id + "\" resolves to multiple require.paths:\n" + filename.join("\n") + "\nSpecify a valid, unique identifier.");
    }
    var file = File(filename);
    if (filename.split(".").pop() == "json") {
        file.open("r");
        var fileContents = file.read();
        file.close();
        return JSON.parse(fileContents);
    };
    if (filename.split(".").pop() != "jsx") {
        file.execute();
        return;
    };
    file.open("r");
    var fileContents = file.read();
    file.close();

    var module = new Module();
    module.__filename = filename;
    module.__dirname = file.parent.fullName;
    module.id = id

    switch (mode) {
        case 0: //global _main + caching;
            module.index = require.cache.length;
            module.type = filename.indexOf("core") != -1 ? "core" : "aboutJS";
            require.cache[id] = module;
            require.cache.length++;
            break;

        case 1: //local _main, no caching;
            module.type = "local";
            delete module.index;
            break;
    }

    var wrapper = Function("module, require, $, aboutJS, exports, imports, log", fileContents);
    wrapper(module, require, $, aboutJS, module.exports, module.imports, module.log, fileContents);
    //module.log.msg(module.toString(), "> Module required as", module.type, "module. Assigned index:", (module.index || "none."));

    if (module.type == "local") {
        return module.exports;
    }

    if (typeof module.exports == "undefined" && module.type == "core") {
        delete module.exports;
        return module;
    }

    return module.exports
}

require.resolve = function (id) {

    function _getPath(id) {
        var _id;
        if (id.indexOf(".") == -1) {
            _id = id + "/main.jsx";
        } else {
            _id = id;
        }
        var p = require.paths.map(function (e, i, t) {
            var cwp = e + "/" + _id;
            var cwf = File(cwp);
            if (cwf.exists == true) {
                return cwp;
            } else {
                return null;
            }
        })

        if (p.nonEmpty().length > 1) {
            return p;
        } else if (p.nonEmpty().length == 1) {
            return p[0];
        } else {
            return null;
        }
    };

    function _getRelativePath(id) {
        if (typeof __dirname == "undefined") {
            throw Error("ResolveError: require with relative path called from top-level scope.")
        }

        var path = this.__dirname;
        var fragPath = path.split("/");
        var fragId = id.split("/");
        fragId.forEach(function (e) {
            if (e == ".") {
                return
            } else if (e == "..") {
                fragPath.pop();
                return
            } else {
                fragPath.push(e);
                return
            }
        });
        var resolved = fragPath.join("/");
        if (File(resolved).exists == true) {
            return resolved;
        } else {
            return null;
        }
    }

    function _findPath(id) {

        function getFolders(dir) {
            var folders = Folder(dir).getFiles();
            folders.forEach(function (e) {
                if (e.fullName.match(/\..+$/gmi) == null) {
                    return e;
                } else {
                    return null;
                };
            })
            return folders.nonEmpty();
        };

        var found = require.paths.map(function (e) {
            return getFolders(e).map(function (ee) {
                return getFolders(ee);
            });
        }).nonEmpty();

        found.push(require.paths);
        found = found.flatten();

        var possibilities = [];

        found.forEach(function (a) {
            possibilities.push(a + "/" + id + "/main.jsx");
            require.formats.forEach(function (p) {
                possibilities.push(a + "/" + id + p);
            });
        });

        var results = possibilities.map(function (path) {
            if (File(path).exists == true) {
                return path
            }
        }).nonEmpty();

        if (results.length == 0) {
            return null;
        }

        if (results.length == 1) {
            return results[0];
        } else {
            return results;
        }
    };

    // var exceptions = ".,main,module,\/,";
    // if (exceptions.split(",").includes(id) == true) {
    //     throw Error("ResolveError: not a valid identifier.");
    // }
    var path;
    if (id.split("/").includes("..") || id.split("/").includes(".")) {
        path = _getRelativePath(id);
    } else {
        path = _getPath(id);
    }
    if (path == null && require.searching == true) {
        path = _findPath(id);
        require.searching = false;
    }

    if (path == null) {
        throw Error("ResolveError: ("+id+")\n identifier could not be resolved to a valid filesystem path.")
    }

    if (path.constructor.name == "Array") {
        return path.unique();
    } else {
        return path;
    }
};

require.local = function (id) {
    return require.main(id, 1);
};

require.drop = function (id) {
    if (typeof require.cache[id] != "undefined") {
        var name = require.cache[id].toString();
        var state = delete require.cache[id];

        if (state) {
            require.cache.length -= 1;
            return $.writeln("Unloaded module ", name);
        } else {
            return $.writeln("Module ", name, " could not be unloaded.");
        }
    } else {
        return $.writeln(id, " could not be found in require.cache.");
    }
};

require.contents = function (id) {
    var file = File(require.resolve(id));
    file.open("r");
    var contents = file.read();
    file.close();
    return contents;
}

require.searching = false;

//////////////////////////imports////////////////////////////
var JSON = require("JSON");


//////////////////////////interface//////////////////////////

var aboutJS = new Object.EMPTY("aboutJS Framework Object");
aboutJS.globals = "Module, require, JSON, log, __local, __root, ad, ap, al, aw"
aboutJS.cache = Object.EMPTY("runtime cache");
aboutJS.modules = require.cache;
aboutJS.log = new require("log");
aboutJS.beep = function () { app.doScript("beep", ScriptLanguage.APPLESCRIPT_LANGUAGE); };
var log = aboutJS.log;
require("worklog").init();


