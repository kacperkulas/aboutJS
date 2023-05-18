aboutJS.require("polyfills");

var fs = aboutJS.utils.emptyObject("Filesystem Utilities");

fs.cwd = __root;
fs.delimiters = aboutJS.utils.emptyObject("fs-dependent path delimiters");
fs.delimiters.win = "\\";
fs.delimiters.windrive = ":";
fs.delimiters.unc = "\\";
fs.delimiters.unix = "/";
fs.delimiters.mac = ":";
                              
fs.path = function(input){
    
};

fs.find = function(query){

}

fs.pwd = function(){
    return fs.cwd;
};

fs.d = function(os){
    os = os || "";
    switch(os.toLowerCase()){
        case "windows":
        case "win":
        case "w":
            return fs.delimiters.win;
        case "ww":
            return fs.delimiters.win+fs.delimiters.win;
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
            return $.writeln("""===================== DELIMITER ALIASES =====================\nWindows : windows, win, w\nUNC : unc\nUnix: linux, unix, nix, u, l\nMacintosh : macos, macintosh, osx, mac, m\nAboutJS : about, aboutjs, framework, aboutjs, a\n\nDefault (no argument) : current filesystem specific delimiter\n=============================================================""");
        default:
            return fs.d(File.fs.charAt(0));
    };
}

fs.cd = function(path){

};

fs.readFile = function(path){

};

fs.resolve = function(path){

};

function _isPath(string){
    if(_isAbsolute(string) || _isRelative(string)){return true}else{return false};
}

function _isAbsolute(string){
    if(string.charAt(0)=="/" && string.substring(1).indexOf("/")!=-1){return true}else{return false};
};

function _isFolder(string){
    if(_isPath(string) && string.match(/\..+$/g) == null){return true}else{return false};
};

function _isFile(string){
    if(_isPath(string) && string.match(/\..+$/g) != null){return true}else{return false};
};

function _isRelative(string){
    if(_isFile)
};

function _isWindowsPath(string){
    if(string.match(/^[a-z]:(\\\\|\\)/gi) != null){return true}else{return false};
};

function _isURI(string){
    var prototcols = ["http", "file", "smb", "https", "mailto", "url"]
    if(string.split(":").join("") == string){return false};
    var _protocol = string.split(":")[0];
    if(!(prototcols.includes(_protocol))){return false};
    if(_isURIPath(string.split(":")[1])){return true};

};

function _isURIPath(string){
    if(string.split(/\\|:/).join("") !== string){return false};
    if(File.encode(string) !== string){return false};
    return true
};

function _isModuleIdentifier(string){

}



function _exists(string){
    if(_isPath(string)){
        if(_isFolder(string)){
            return Folder(string).exists;
        };
        if(_isFile(string)){
            return File(string).exists;
        };
    }
}

function _cwdContains(string){

}
