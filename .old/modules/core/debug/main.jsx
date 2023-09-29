var debugOn = false;

function methodDebugger(method, args) {
    var _result;
    function _getLine(err) {
        var _lineIndex = err["line"];
        var _srcString = err["source"].split("\n")
        var _offendingLine = _srcString[_lineIndex - 2];
        return ["error: " + err.message, "line: " + _lineIndex, "source: " + _offendingLine].join("\n");
    }
    try {
        _result = method(args);
        return _result;
    } catch (err) {
        return $.writeln(_getLine(err));
    };
};

function _getDeclaredVariables(thisArg, namespace) {
    var differences = [];
    var thisKeys = Object.keys(thisArg);
    var namespaceKeys = Object.keys(namespace);

    var deltaKeys = namespaceKeys.map(function (e) { if (thisKeys.includes(e)) { return null } else { return e } }).nonEmpty();
    return deltaKeys;
};

function _isModule(string) {
    return !!aboutJS.require.resolve(string);
}


function quickDebug(method, args) {
    errorLine.toConsole = true;
    try {
        method(args);
    } catch (err) {
        errorLine(err);
    }
}
// function _analyze(method, args){
//     switch(true){
//         case method instanceof Function:
//             var fnBody = method.toString();
//             break;
//         case method instanceof File:
//             var fnBody = 
//         case method instanceof Function:
//     }
// }

function errorLine(err) {
    var _lineIndex = err["line"] - 2;
    var _srcString = err["source"].split("\n")
    var _file = "[ File Name ]: " + err["fileName"];
    if (_file == "[ File Name ]: ") {
        var rawcode = err["source"].lines();
        var maxn = rawcode.length.toString().length;
        var code = "[ Source ]: \n" + "\n".pad("r", 101, String.SHADE1) + "\n" + rawcode.map(function (e, i) {
            if (i == _lineIndex) {
                var num = "| " + i.toString().pad("l", maxn, " ") + " |" + String.TRIANGLE_RIGHT;
                var pad = num.pad("l", 17, String.SHADE3);
                var padR = ("\t" + String.TRIANGLE_LEFT + "|");
            } else {
                var num = "| " + i.toString().pad("l", maxn, " ") + " |";
                var pad = num.pad("l", 16, String.SHADE1);
            }
            return (i == _lineIndex) ? (pad + e + padR).pad("r", 99, String.SHADE3) : pad + e;
        }).slice(_lineIndex - 8, _lineIndex + 8).join("\n");
        _file = code;
    }
    var _offendingLine = _srcString[_lineIndex].replace("\t", "");
    var msg = ["\n".pad("r", 101, String.SHADE1) + "\n", ("[ ERROR ]: " + err.message),
    ("[ Line " + _lineIndex + " ]: " + _offendingLine.replace(/\t/g, "")), _file].join("\n");
    if (errorLine.toConsole) {
        return $.writeln(msg);
    } else {
        return msg;
    }
}
errorLine.toConsole = false;

function getName(obj) {
    var name;
    if (typeof obj == "function") {
        name = obj.toString().split("(")[0].remove("function ");
    } else if (typeof obj == "object") {
        if (obj.toString().split(" ").length == 2) {
            name = obj.toString().remove("[", "]", "object", "class", "struct");
        }
    }
    return name.remove("\n");
};

function getVariableNames(obj) {
    switch (true) {
        case (typeof obj == "string"):
            var vars = obj.match(/((?:var|const) )\w+/mig).join("\n").replace(/var /gm, "").split("\n").unique();
            return vars;
        case (typeof obj == "function" && obj.toString().includes("[native code]") == false):
            var declarations = getVariableNames(obj.toString());
            return declarations;
        case (typeof obj == "object" && obj != null && typeof obj.reflect != "undefined"):
            return Object.data(obj.reflect.properties).replace(/^.+\ \:\ /gm, "").lines();
        default:
            return undefined;
    }
}


function getFunctionNames(obj) {
    switch (true) {
        case (typeof obj == "string"):
            var fns = obj.match(/function \w+/mig).join("\n").replace(/function /gm, "").split("\n").unique();
            return fns;
        case (typeof obj == "function" && obj.toString().includes("[native code]") == false):
            var declarations = getFunctionNames(obj.toString());
            return declarations;
        case (typeof obj == "object" && obj != null && typeof obj.reflect != "undefined"):
            return Object.data(obj.reflect.methods).replace(/^.+\ \:\ /gm, "").lines();
        default:
            var keys = Object.keys(obj);
            var functions = keys.map(function (e) {
                if (typeof obj[e] == "function") {
                    return e
                } else {
                    return
                }
            }).unique();
            return functions
    }
}

function out() {
    if (aboutJS.require.cache.debug.exports.on == true) {
        return $.writeln(Array.prototype.slice.call(arguments).join(""));
    } 
};

function assert() {
    var args = Array.prototype.slice.call(arguments);
    if (args.length == 1 && typeof args[0] == "boolean") {
        if (args[0] == false) {
            throw EvalError("Assertion condition has not been met.");
        }
    } else if (args.length == 2) {
        if (args[0] != args[1]) {
            throw EvalError("Assertion condition has not been met.");
        }
    } else if (args.length > 2 && typeof args[1] == "string") {
        var predicate = args[0];
        var condition = args.slice(2);
        switch (args[1]) {
            case ">":
            case "gt":
                if (!(predicate > condition)) { throw EvalError("Assertion condition has not been met."); };
                break;
            case ">=":
            case "ge":
                if (!(predicate >= condition)) { throw EvalError("Assertion condition has not been met."); }
                break;
            case "<":
            case "lt":
                if (!(predicate < condition)) { throw EvalError("Assertion condition has not been met."); }
                break;
            case "<=":
            case "le":
                if (!(predicate <= condition)) { throw EvalError("Assertion condition has not been met."); }
                break;
            case "!=":
            case "ne":
                if (!(predicate != condition)) { throw EvalError("Assertion condition has not been met."); }
                break;
            case "==":
            case "eq":
                if (!(predicate == condition)) { throw EvalError("Assertion condition has not been met."); }
                break;
            case "===":
            case "is":
                if (!(predicate === condition)) { throw EvalError("Assertion condition has not been met."); }
                break;
            case "!==":
            case "not":
                if (!(predicate !== condition)) { throw EvalError("Assertion condition has not been met."); }
                break;
        }
    }
    return true
}

function start(){
    $.writeln("aboutJS: debugging output turned on");
    module.exports.on = true;
};

function stop(){
    $.writeln("aboutJS: debugging output turned off");
    module.exports.on = false;
};

module.exports.on = false;
module.exports.start = start;
module.exports.stop = stop;
module.exports.out = out;
module.exports.assert = assert;

module.exports.method = methodDebugger;

module.exports.getErrorLine = errorLine;