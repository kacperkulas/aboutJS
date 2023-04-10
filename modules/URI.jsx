
function URI(){
    URIConstructor.call(this);
};
function URI(path){
    URIConstructor.call(this, [path, "path"]);
};
function URI(uri){
    URIConstructor.call(this, [uri, "uri"]);
};
function URI(file){
    URIConstructor.call(this, [file, "file"]);
}

function URIConstructor(arguments){
   
    this.isValid = "";
    this.protocol = "";
    this.allowedChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~=/?#[]@!$&'()*+;;=";
    this.path = "";
    this.fullName = "";
    this.file = ""
    this.fs = {
        uri : "",
        reachable : false
    };
    this.network = {
        uri : "",
        reachable : false
    };

    var fs = File.fs.toLowerCase().substring(0,3);
    var netprefix = "file://";
    var fsprefix = "file:///";
    
    function set(property, value){
        property = value;
        return
    };

    function validate(input){
        function callback(element, index, thisArg){
            return (this.allowedChars.indexOf(element) == -1);
        };
        var resultArr = input.split("").map(callback).unique();
        return (resultArr[1]) ? resultArr[0] && resultArr[1] : resultArr[0];    
    };

    function convert(input){
        var converted;
        switch(type){
            case "fs-win":
                converted = fsprefix + input.replace(/\\/g, "/");
                break;
            case "net-win":
                converted = netprefix + input.substring(1).replace(/\\/g, "/");
                break;
            case "fs-mac":
                converted = fsprefix + input.replace(/\\/g, "/").replace(/\:/g, "/");
                break;
            case "net-mac":
                converted = netprefix + input.substring(1).replace(/\\/g, "/").replace(/\:/g, "/");
                break;
        };
        return encodeURI(converted);
    }
    

    switch(arguments.length){
        case 0:
            break;
        default:
            switch(arguments[1]){
                case "uri":

                    break;
                case "path":
                    var pathFS = URI.fsIdentify(arguments[0]);
                    var pathType = pathFS.split("-")[0];
                    set(this.isValid, validate(arguments[0]));
                    if(this.isValid == false){
                        throw new Error("Cannot create URI from given path: " + arguments[0]);                        
                    }
                    set(this.path, arguments[0]);
                    set(this.file, new File(arguments[0]))
                    set(this.fs.reachable, this.file.exists);
                    set(this.network.reachable, this.file);



                    
                    
                    break;
                case "file":

                    break;

            }
            break;
    }

    return this
};

URI.toLocalWindows = function(drive, path){

};

URI.toLocalMac = function(path){

};

URI.toURI = function(path, protocol){

};

URI.toFile = function(path, fs){

};

URI.fsIdentify = function (path){
    if(
        path.split("\\") != path ||
        path.split("/") != path &&
        "ABCDEFGHIJKLMNOPQRSTUWXYZ".indexOf(path.charAt(0)) != 1 &&
        path.charAt(1) == ":"
    ){
        return "fs-win"
    };
    if(
        path.split("\\") != path &&
        path.substring(0,2) == "\\\\"
    ){
        return "net-win"
    };
    if(
        path.charAt(0) != "/" &&
        path.split(":") != path &&
        path.split(":")[1] == ("Volumes" || "Macintosh HD")
    ){
        return "fs-mac"
    };
    if(
        path.charAt(0) == "\\" &&
        path.split(":") == path &&
        path.split("\\")[1] == ("Volumes" || "Macintosh HD")
    ){
        return "net-mac"
    };
};

//                                                      URI LOCAL FORM              URI NETWORK FORM
// network windows \\computer\folder                    file:///folder              file://computer/folder
// network mac /Volumes/folder                          file:///folder              file://computer/folder
// fs windows Drive:\folder                             
// fs mac Macintosh HD:folder
// 