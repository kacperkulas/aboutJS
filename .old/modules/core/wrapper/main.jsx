function body(fn){
    var _str = fn.toString();
    var _body = _str.replace(/^.+\{/m, "").replace(/\}$/m, "");
    return _body;
}

function args(fn){
    return fn.toString().match(/\(.+\)/m).join().replace(/\(|\)|\ /g, "").split(",");
}


var closure = function(fn){
    var _body = "return (function(){\n" + body(fn); + "\n})()";
    return Function(_body);
}

function moduleLoader(modulePath){
    if(typeof modulePath == "undefined"){throw new ReferenceError("Module path is undefined.");}
    
    var _mpath;
    if(modulePath instanceof File){
        _mpath = modulePath.fullName;
    }else if(typeof modulePath == "string" && File(modulePath).exists == true){
        _mpath = modulePath
    }else if(typeof modulePath == "string" && File(modulePath).exists == false){
        try{
            _mpath = aboutJS.require.resolve(modulePath);
        }catch(err){ throw new ReferenceError("Provided path could not be resolved: "+modulePath); }
    }else{ throw new ReferenceError("Provided path is invalid: "+modulePath); }

    function Module() {
        this.__filename = "";
        this.__dirname = "";
        this.exports = {};
        this.exports.__proto__ = null;
        this.exports.toString = function () {
            return "localmodule: " + File(_mpath).name.split(".")[0];
        };
    };

    try{
        var moduleCode = aboutJS.utils.readFile(_mpath);
        var module = new Module();
        module.__filename = _mpath;
        module.__dirname = File(_mpath).parent.fullName;
        var wrapper = Function("module, exports, __filename, __dirname, $", moduleCode);
        wrapper(module, module.exports, module.__filename, module.__dirname, $);
        return module.exports;

    }catch(err){
        var _lineIndex = err["line"];
        var _srcString = err["source"].split("\n")
        var _offendingLine = _srcString[_lineIndex - 1];
        var msg = ["error: " + err.message, "line: " + _lineIndex, "source: " + _offendingLine].join("\n");
        $.writeln(msg);
    }

}

function tcBlock(fn, errorFn){
    if(typeof fn != "function"){
        throw TypeError("Try-Catch wrapper: Expected a Function instance as fist argument, got: "+typeof fn);
    }
    var args;
    if(arguments.length > 3){
        args = Array.prototype.slice.call(arguments,2);
        $.writeln(argarray);
        //var _args = argarray.slice(2);
    }    

    if(errorFn == undefined){
        errorFn = function(error){throw error};
    };

    try{
        return fn(args);
    }catch(err){
        return errorFn(err);
    }
}

module.exports.trycatch = tcBlock;
module.exports.loader = moduleLoader;