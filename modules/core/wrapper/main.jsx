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