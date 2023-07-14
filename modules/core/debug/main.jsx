function methodDebugger (method, args){
    var _result;
      function _getLine(err){
        var _lineIndex = err["line"];
        var _srcString = err["source"].split("\n")
        var _offendingLine = _srcString[_lineIndex-1];
        return ["error: "+err.message, "line: "+_lineIndex, "source: "+_offendingLine].join("\n\n");
    }
    try{
        _result=method(args);
        return _result;
    }catch(err){
       return $.writeln(_getLine(err));
    };
};

function _getDeclaredVariables(thisArg, namespace){
    var differences = [];
    var thisKeys = Object.keys(thisArg);
    var namespaceKeys = Object.keys(namespace);

    var deltaKeys = namespaceKeys.map(function(e){if (thisKeys.includes(e)){return null}else{return e}}).nonEmpty();
    return deltaKeys;
};

function _isModule(string){
    return !!aboutJS.require.resolve(string);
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

module.exports.method = methodDebugger;