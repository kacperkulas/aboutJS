var paths = [
    __root + "/modules/core",
    __root + "/modules",
    __local + "/modules",
    __root
];

var patterns = [
    ".jsx",
    ".json",
    ".csv",
    ".txt",
    ".xls",
    ".indl",
    ".indd"
];

var _date = function () {
    var D, Y, M, d, h, m, s, ms;
    D = new Date();
    Y = D.getFullYear();
    M = D.getMonth() + 1;
    d = D.getDate();
    h = D.getHours();
    m = D.getMinutes();
    s = D.getSeconds();
    ms = D.getMilliseconds();
    (s < 10) ? s = "0" + s.toString() : s = s;
    var result = [Y, M, d].join("/") + " " + [h, m, s].join(":") + "." + ms.toString();
    return result
};

function _getPath(id) {
    var _id;
    if (id.indexOf(".") == -1) {
        _id = id + "/main.jsx";
    } else {
        _id = id;
    }
    var p = paths.map(function (e, i, t) {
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

    var found = paths.map(function (e) {
        return getFolders(e).map(function (ee) {
            return getFolders(ee);
        });
    }).nonEmpty();

    found.push(paths);
    found = found.flatten();

    var possibilities = [];

    found.forEach(function (a) {
        possibilities.push(a + "/" + id + "/main.jsx");
        patterns.forEach(function (p) {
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

function _resolve(id) {
    var exceptions = ".,main,module,\/,";
    if (exceptions.split(",").includes(id) == true) {
        throw Error("ResolveError: not a valid identifier.");
    }
    var path;
    path = _getPath(id);
    if (path == null) {
        path = _findPath(id);
    }

    if (path == null) {
        throw Error("ResolveError: identifier could not be resolved to a valid filesystem path.")
    }

    if (path.constructor.name == "Array") {
        return path.unique();
    } else {
        return path;
    }
};

function Module() {
    this.id = "";
    this.index = NaN;
    this.__filename = "";
    this.__dirname = "";
    this.type = "";
    this.exports = new Object.EMPTY("API")
    this.imports = new Object.EMPTY("Dependencies");
};

Module.prototype.__proto__ = null;
Module.prototype.toString = function () {
    return this.__filename.split("/").pop().split(".")[0] + "@" + this.id;
};
Module.prototype.log = (function(){
    var messages = [];
    var module = this.id;
    var _msg = function () {
        var msg = Array.prototype.slice.call(arguments, 0);
        var _msg = [_date(), " ", msg.flatten().join(" ")];
        this.messages.push(_msg.join(""));
    }
    var _err = function(){
        var msg = Array.prototype.slice.call(arguments, 0);
        var _msg = [_date(), "[ERROR]>", msg.flatten().join(" "), "in", module.toString()].join(" ");
        this.messages.push(_msg);
        throw Error([msg.flatten().join(" "), "in", module].join(" "));
    }
    var _log = new Object.EMPTY("debug log");
    _log.messages = messages;
    _log.msg = _msg;
    _log.err = _err;

    return _log;
}())


function _require(id, mode) {
    mode = mode || 0;
    if (typeof _require.cache[id] != "undefined") {
        return _require.cache[id].exports;
    }
    var filename = _resolve(id);
    if (filename.constructor.name == "Array" && filename.length > 1) {
        throw Error("ResolveError: identifier \"" + id + "\" resolves to multiple paths:\n" + filename.join("\n") + "\nSpecify a valid, unique identifier.");
    }
    var file = File(filename);
    if (filename.split(".").pop() != "jsx") {
        file.execute();
        return;
    };
    file.open("r");
    var fileContents = file.read();
    file.close();

    var module = new Module();
    module.id = id;
    module.__filename = filename;
    module.__dirname = file.parent.fullName;

    switch (mode) {
        case 0: //global require + caching;
            module.index = _require.cache.length;
            module.type = filename.indexOf("core") != -1 ? "core" : "aboutJS";
            _require.cache[id] = module;
            _require.cache.length++;
            break;

        case 1: //local require, no caching;
            module.type = "local";
            delete module.index;
    }

    var wrapper = Function("module, require, $, aboutJS, exports, imports, log", fileContents);
    wrapper(module, _require, $, aboutJS, module.exports, module.imports, module.log, fileContents);
    module.log.msg(module.toString(), "> Module required as", module.type, "module. Assigned index:", (module.index || "none."));

    if (module.type == "local") {
        return module;
    }

    if (typeof module.exports == "undefined" && module.type == "core") {
        delete module.exports;
        return module;
    }

    return module.exports
}

function _local(id) {
    return _require(id, 1);
};

function _unrequire(id){
    if(typeof _require.cache[id] != "undefined"){
        var name = _require.cache[id].toString();
        var state = delete _require.cache[id];

        if(state){
            _require.cache.length -= 1;
            return $.writeln("Unloaded module ", name);
        }else{
            return $.writeln("Module ", name, " could not be unloaded.");
        }
    }else{
        return $.writeln(id, " could not be found in require.cache.");
    }
}

_require.cache = new Object.EMPTY("Modules Cache");
_require.cache.length = 0;
_require.resolve = _resolve;
_require.local = _local;
_require.drop = _unrequire;
