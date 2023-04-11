//@include "./imports.jsx"

function Log(){
    return new LogConstructor();
}


function LogConstructor(){
    var user = app.userAdobeId.replace(/\./g, "-").split("@")[0];
    this.path = Folder.myDocuments +  "/AboutScript_logs/" + user + "_log.txt";
    this.folder = new Folder(this.path.slice(0, this.path.lastIndexOf("/")));
    this.file = new File(this.path);
    this.predefined = undefined;

    this.folder.create();
    if(this.file.exists == false){
        this.file.open("w");
        this.file.writeln("DATA\tGODZINA\tKOMUNIKAT\tSKRYPT\tUZYTKOWNIK");
        this.file.close();
    }

    function loadPredefined(){
        var predefFile = File(as.folders.root + "/config/templates/predefinedLogMessages.txt");
        return this.predefined = $.evalFile(predefFile);
    }

    this.write = function(){
        function sanitize(e,i,t){
            if(e.constructor.name == "Date"){
                return new String("");
            }
            else{
                return new String(e);
            }
        };        
        try{
            var script = app.activeScript.name;
        }
        catch(e){
            var script = "DEBUG";
        };
        if(arguments.length == 1 && this.predefined.hasOwnProperty(arguments[0])){
            var msg = Date.log() + "\t" + this.predefined[arguments[0]] + "\t" + script + "\t" + app.userAdobeId + "\n";
        }
        else{
            var msg = Date.log() + "\t" + arguments.map(sanitize).join(" ") + "\t" + script + "\t" + app.userAdobeId + "\n";
        }
        
        this.file.open("a");
        this.file.writeln(msg);
        this.file.close();
        return $.writeln(msg);
    }

    loadPredefined();
  
    return this;
};
