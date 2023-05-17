aboutJS.require("polyfills");
function _emptyObject(name){
    var assgn = {__proto__:null, toString:function(){return name}};
    var _rtrn = {};
    Object.assign(_rtrn, assgn);
    return _rtrn
}

function AboutDocument(){
    this.name;
    this.path;
    this.creationDate;
    this.pageItems;
    this.dataSets;
    this.internalProperties = _emptyObject("Project-specific properties");
    
}