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

module.exports.method = methodDebugger;