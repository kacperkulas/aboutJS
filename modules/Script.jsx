//asManifest/imports:array,object,log&enabled:true&author:kacper.kulas&version:1.0.0&isUserScript:false&isStartupScript:false&comments:Script file wrapper, provides methods for executing scripts.
function Script(){
    return ScriptConstructor(arguments);
};

function ScriptConstructor(){
    this.name = undefined;
    this.enabled = undefined;
    this.imports = undefined;
    this.file = undefined;
    this.isStartupScript = undefined;
    this.isUserScript = undefined;
    this.version = undefined;
    this.author = undefined;
    this.comments = undefined;
    this.isValid = undefined;

    function set(property, value){
        if(this.hasOwnProperty(property) == true){
            this[property] = value;
        };
    };


    var args = arguments;
    switch(args.length){
        case 0 : return this;
        case 1:
            switch(args[0].constructor.name){

                case "File":
                    set(this.file, args[0]);
                    set(this.name, args[0].name);
                    var manifest = this.getManifest(this.file);
                    for(p in manifest){
                        set(this[p], manifest[p]);
                    };
                    return this;

                case "Object":
                    if(args[0].hasOwnProperty("name")){
                        return as.debug.log.predefined(0);
                    }
                    for(p in args[0]){
                        set(this[p], args[0][p]);
                    }
                    (this.file != undefined) ? this.isValid = true : this.isValid = false;
                    return this;
            };

    }
}

ScriptConstructor.prototype.getManifestObject = function(file){
    result = {};
    function setPropertyCallback(element, index, thisArg){
        var values = element.split(":");
        return thisArg.setProperty(values[0], values[1]);
    };
    if(file.exists){
        file.open("r");
        var output = file.read().split("\n")[0];
        file.close();
    };
    output = output.substring(2).replace("asManifest/", "").split("&");
    output.forEach(setPropertyCallback, result);
    return result;
};

ScriptConstructor.prototype.getManifestString = function(file){
    result = {};
    function setPropertyCallback(element, index, thisArg){
        var values = element.split(":");
        return thisArg.setProperty(values[0], values[1]);
    };
    if(file.exists){
        file.open("r");
        var output = file.read().split("\n")[0];
        file.close();
    };
    
    return output;
};

ScriptConstructor.prototype.execute = function(){

};

ScriptConstructor.prototype.setManifest = function(){
    var manifest = [];
    switch(arguments[0].constructor.name){
        case "Object":
            for(p in arguments[0]){
                if(this.hasOwnProperty(p)){
                    manifest.push(new String(arguments[0][p] + ":" + arguments[0].getValue(p)));
                };
            };
            manifest = "//asManifest/" + manifest.join("&") + "\n";
            break;
        case "Script":
            manifest = new String().concat("//asManifest/name:", this.name,"&enabled:",this.enabled,"&imports:",this.imports,"&file:", this.file.getRelativeURI(as.folders.root),"&isStartupScript:", this.isStartupScript,"&isUserScript:", this.isUserScript,"&isValid:", this.isValid,"&version:", this.version,"&author:", this.author,"&comments:", this.comments);
            break;
        case "String":
            manifest = arguments[0];
            break;        
    };
    
};