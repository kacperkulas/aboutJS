aboutJS.require("polyfills");

function fsPath() { };

fsPath.prototype.__proto__ = null;
fsPath.prototype.constructor = fsPath;

fsPath.prototype.toString = function () { return this.valueOf() };

fsPath.prototype.getPath = function (os) {

    if (!!os) {
        var _os = os.charAt(0).toLowerCase();
    } else {
        var _os = "";//File.fs.charAt(0).toLowerCase();
    };

    return this.valueOf(_os);
};


fsPath.prototype.valueOf = function (os) {
    if (!!os) {
        var _os = os.charAt(0).toLowerCase();
    } else {
        var _os = "";//File.fs.charAt(0).toLowerCase();
    };
    //update validity on calls

    switch

    var _drvdel = (_os == "w" && this.root.length == 1) ? ":" : "";
    return this.root + _drvdel + fs.d(_os) + this.dir.replace(RegExp(fs.d(), "gmi"), fs.d(_os)) + fs.d(_os) + this.basename;
};

fsPath.fsValidate = function (path) {
    var obj;
    switch (path.constructor.name) {
        case "String":
            obj = fsPath.parse(path);
            break;
        case "File":
        case "Folder":
            obj = fsPath.parse(path.fsName)
            break;
        case "fsPath":
            obj = path;
            break;
        default:
            $.writeln("Cannot parse argument as fsPath object.");
            return undefined;
    };



}

fsPath.parse = function (string) {
    if (typeof string != "string") { return undefined };
    var _returnObject = new fsPath();
    var _type = _getPathType(string);
    var _rel = !(_isAbsolute(string));
    var strArr = string.split(/\:|\\|\//gmi);
    var elems = [];
    strArr.forEach(function (e, i, t) {
        if (!!e) {
            elems.push(e);
        }
    });
    _returnObject.root = elems[0];
    _returnObject.basename = elems[elems.length-1];
    _returnObject.dir = elems.join(fs.d());
    if (_isFolder(string)) {
        _returnObject.name = _returnObject.basename;
        _returnObject.extension = null;
        _returnObject.parent = _returnObject.dir.substring(0, _returnObject.dir.lastIndexOf(fs.d()));
    } else {
        _returnObject.name = _returnObject.basename.split(".")[0];
        _returnObject.extension = _returnObject.basename.split(".")[1];
        _returnObject.parent = _returnObject.dir;
    };
    return _returnObject;
};

var fs = aboutJS.utils.emptyObject(File.fs.toLowerCase());

fs.valueOf = function () {
    return File.fs.toLowerCase();
};

fs.cwd = __root;
fs.delimiters = aboutJS.utils.emptyObject("fs-dependent path delimiters");
fs.delimiters.win = "\\";
fs.delimiters.windrive = ":";
fs.delimiters.unc = "\\";
fs.delimiters.unix = "/";
fs.delimiters.mac = ":";

fs.path = function (input) {

};

fs.find = function (query) {

};

fs.ls = function (path) {
    path = path || fs.pwd();
    if (_isFile(path)) {
        aboutJS.log(["Warning! - fs.ls called with argument: "], [path], ["Expected a Directory, but got File path instead - returning parent elements!"]);

    }
};

fs.alias = function (alias, path) {

}

fs.getFiles = function(path){
    var _pth;
    switch(path.constructor.name){
        case "fsPath":
            _pth = path;
            break;
        case "String":
            if(_isFile(path) || _isFolder(path)){
                _pth = fsPath.parse(path)
            }
    }
    if(_isFile(path))
}

fs.pwd = function () {
    return fs.cwd;
};

fs.d = function (os) {
    if (!!os) { var _os = os } else { var _os = "" };
    switch (_os.toLowerCase()) {
        case "windows":
        case "win":
        case "w":
            return fs.delimiters.win;
        case "ww":
            return fs.delimiters.win + fs.delimiters.win;
        case "windrive":
        case "wd":
            return fs.delimiters.windrive;
        case "unc":
            return fs.delimiters.unc;
        case "linux":
        case "unix":
        case "nix":
        case "l":
        case "u":
            return fs.delimiters.unix;
        case "macos":
        case "macintosh":
        case "osx":
        case "mac":
        case "m":
            return fs.delimiters.mac;
        case "about":
        case "a":
        case "f":
        case "framework":
        case "aboutjs":
            return fs.delimiters.unix;
        case "help":
        case "h":
        case "?":
            return $.writeln("===================== DELIMITER ALIASES =====================\nWindows : windows, win, w\nUNC : unc\nUnix: linux, unix, nix, u, l\nMacintosh : macos, macintosh, osx, mac, m\nAboutJS : about, aboutjs, framework, aboutjs, a\n\nDefault (no argument) : current filesystem specific delimiter\n=============================================================");
        case "fs":
            return fs.d(File.fs.charAt(0));
        default:
            //return fs.d(File.fs.charAt(0));
            return fs.d("about");
    };
}

fs.cd = function (path) {

};

fs.readFile = function (path) {

};

fs.writeFile = function (path, data) {

};

fs.resolve = function (path) {

};

function _isPath(string) {
    if (_isMacintoshPath(string) ||
        _isWindowsPath(string) ||
        _isUnixPath(string)||
        _isURI(string) ||
        _isURIPath(string)) { return true }else{return false};
};

function _isAbsolute(string) {
    if (string.charAt(0) == "/" && string.substring(1).indexOf("/") != -1) { return true } else { return false };
};

function _isFolder(string) {
    if (_isPath(string) && string.match(/\..+$/g) == null) { return true } else { return false };
};

function _isFile(string) {
    if (_isPath(string) && string.match(/\..+$/g) != null) { return true } else { return false };
};

// function _isRelative(string) {
//     if (_isFile)
// };

function _isWindowsPath(string) {
    if (string.match(/^([a-zA-Z]):[\\\/]((?:[^<>:"\\\/\|\?\*]+[\\\/])*)([^<>:"\\\/\|\?\*]+)\.([^<>:"\\\/\|\?\*\s]+)$/gi) == string) { return true } else { return false };
};

function _isMacintoshPath(string) {
    if (string.search(/:/g) > 0 && string.match(/^macintosh hd|^volumes/gi) != null) { return true } else { return false };
};

function _isUnixPath(string) {
    if ($.global.encodeURI(string).replace(/\%20/gm, " ") == string && string.match(/^\/|^~/gi) != null) { return true } else { return false };
}

function _isURI(string) {
    var prototcols = ["http", "file", "smb", "https", "mailto", "url"]
    if (string.split(":").join("") == string) { return false };
    var _protocol = string.split(":")[0];
    if (!(prototcols.includes(_protocol))) { return false };
    if (_isURIPath(string.split(":")[1])) { return true };

};

function _getPathType(path) {
    if (_isMacintoshPath(path)) { return "m" };
    if (_isWindowsPath(path)) { return "w" };
    if (_isUnixPath(path)) { return "u" };
    if (_isURI(path)) { return "URI" };
    if (_isURIPath(path)) { return "u" };

    return "undefined";
};

function _replacer() {
    var _replacements = [
        ["%d", fs.d()],
        ["%w", fs.d("w")],
        ["%m", fs.d("m")],
        ["%u", fs.d("u")],
        ["%user", _getUser()],
        ["%desktop", Folder.desktop],
        ["%documents", Folder.myDocuments],



    ];
};

function _getUser(os) {
    os = os.charAt(0).toLowerCase() || File.fs.charAt(0).toLowerCase();
    switch (os) {
        case "w":
            return $.getenv("USERNAME")
        case "m":
            return $.getenv("USER");
        case "u":
            return $.getenv("USER");
    }
}



function _isURIPath(string) {
    if (string.split(/\\|:/).join("") !== string) { return false };
    if (File.encode(string) !== string) { return false };
    return true
};

function _isModuleIdentifier(string) {

}



function _exists(string) {
    if (_isPath(string)) {
        if (_isFolder(string)) {
            return Folder(string).exists;
        };
        if (_isFile(string)) {
            return File(string).exists;
        };
    }
}

function _cwdContains(string) {

}