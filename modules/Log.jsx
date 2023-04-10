//@include "./imports.jsx"

function Log(){
    return new LogConstructor();
}

// function Log(arguments){
//     new LogConstructor();
//     log(arguments);
// }

function LogConstructor(){
    var user = app.userAdobeId.replace(/\./g, "-").split("@")[0];
    this.path = Folder.myDocuments +  "/AboutScript_logs/" + user + "_log.txt";
    this.folder = new Folder(this.path.slice(0, this.path.lastIndexOf("/")));
    this.file = new File(this.path);

    this.folder.create();
    if(this.file.exists == false){
        this.file.open("w");
        this.file.writeln("DATA\tGODZINA\tKOMUNIKAT\tSKRYPT\tUZYTKOWNIK");
        this.file.close();
    }

    this.log = function(){

        var args = new Array(arguments.length);
        function fillArgs(e,i,t){
            return t[i];
        };

        args.forEach(fillArgs, arguments);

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
        }        

        var msg = Date.log() + "\t" + args.forEach(sanitize).join(" ") + "\t" + script + "\t" + app.userAdobeId + "\n";
        $.writeln(msg); //DEBUG
        this.file.open("a");
        this.file.writeln(msg);
        this.file.close();
        return        
    }

    this.predefined = function(messageNumber){
        var messageFile = File(as.folders.config + "/templates/predefinedLogMessages.txt");
        messageFile.open("r");
        return messageFile.read().split("\n")[messageNumber].split("#")[1];
    }

    if(arguments.length > 0){
        return log(arguments);
    }

    return this;
};
