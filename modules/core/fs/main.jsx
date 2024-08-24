function filesystem(base) {

    switch (true) {
        case typeof base == "undefined":
            base = Folder(app.activeDocument.filePath);
            this.parent = app.activeDocument;
            break;
        case base instanceof String:
            base = Folder(base);
            break;
        case base instanceof Folder:
            base = base;
            break;
        default:
            throw new Error("TypeError: filesystem base not an instance of Folder.");
    };

    this.base = base;
    this.cwd = base;
    this.toc = new Object.EMPTY("Catalog");

}

filesystem.prototype = new Object.EMPTY("[object Filesystem]");

////////////////////////////////////////////////////////////////////////////////////////////////

function _mkdir(identifier) {
    var self = this;
    if (!(identifier instanceof String)) {
        throw new Error("TypeError: identifier not an instance of String. (mkdir)\ntypeof " + identifier + " == " + typeof identifier + ".");
    }
    var dirstack = identifier.split(/\/|:/g);
    var _cd = "";
    dirstack.forEach(function (dir) {
        var path = [self.cwd.fullName, _cd, dir].join("/");
        var cf = Folder(path);
        if (!(cf.exists)) {
            cf.create();
            _cd += dir;
        }
    })
    if(Folder(this.cwd + "/" + identifier.replace(/:/gmi, "/")).exists){
        return true
    }else{
        return false
    }
}

filesystem.prototype.mkdir = function(){
    var result, message;
    var args = Array.prototype.slice.call(arguments);
    var state = args.map(_mkdir).unique().join();
    switch(state){
        case "true":
            result = true;
            message = "Folder(s) created successfully";
            break;
        case "false":
            result = false;
            message = "Could not create folder(s). Please check accessibility of filesystem."
            break;
        default:
            result = false;
            message = "Not all folders have been created. Please check arguments of mkdir command."
    }

    $.writeln(message); //DEBUG
    return result;
}

////////////////////////////////////////////////////////////////////////////////////////////////

filesystem.prototype.cd = function(dir){
    var temp = new filesystem(dir);
    this.cwd = temp.base;
}