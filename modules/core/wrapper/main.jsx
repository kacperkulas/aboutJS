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

function moduleLoader(moduleArgs, modulePath, thisArgs){
    if(typeof moduleArgs != "string"){throw new TypeError("Incorrect type of module arguments. Expected: string, received: "+typeof moduleArgs);}
    if(typeof modulePath == "undefined"){throw new ReferenceError("Module path is undefined.");}
    
    var _thisArgs = Array.prototype.slice.call(arguments, 2);
    
    var _mpath;
    if(modulePath instanceof File){
        _mpath = modulePath.fullName;
    }else if(typeof modulePath == "string" && File(modulePath).exists == true){
        _mpath = modulePath
    }else if(typeof modulePath == "string" && File(modulePath).exists == false){
        try{
            _mpath = aboutJS.require.resolve(modulePath);
        }catch(err){
            throw new ReferenceError("Provided path could not be resolved: "+modulePath);
        }
    }
    else{
        throw new ReferenceError("Provided path is invalid: "+modulePath);
    }

    try{
        var _module = aboutJS.utils.emptyObject("module "+_mpath.split("/").pop().split(".")[0]);
        var _moduleCode = aboutJS.utils.readFile(_mpath);
        var _wrapper = Function(new String(moduleArgs), _moduleCode);
        _wrapper.call(_module, _thisArgs);
        return _module;
        
    }catch(err){
        var _lineIndex = err["line"];
        var _srcString = err["source"].split("\n")
        var _offendingLine = _srcString[_lineIndex - 1];
        var msg = ["error: " + err.message, "line: " + _lineIndex, "source: " + _offendingLine].join("\n");
        $.writeln(msg);
    }

}

function tcBlock(fn, errorFn, args){
    if(typeof fn != "function"){
        throw TypeError("Try-Catch wrapper: Expected a Function instance as fist argument, got: "+typeof fn);
    }
    if(arguments.length > 3){
        var argarray = Array.prototype.slice.call(arguments);
        $.writeln(argarray);
        var _fn = argarray[0];
        var _errFn = argarray[1];
        var _args = argarray.slice(2);
    }else{
        var _fn = fn;
        var _errFn = errorFn;
        var _args = args;
    };

    if(_errFn == undefined){
        _errFn = function(error){throw error};
    };

    try{
        return _fn(_args);
    }catch(err){
        _errFn(err);
    }
}

module.exports.trycatch = tcBlock;
module.exports.loader = moduleLoader;