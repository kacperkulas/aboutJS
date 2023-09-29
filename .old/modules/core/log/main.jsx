

/**
 * Writes message to the log file. Arguments are concatenated, with date, caller and user in the resulting message.
 * @returns {any}
 */

function write(){
    var file = File(__local+"/aboutJS_log.txt");
    switch(arguments[0]){
        case "DIVIDER":
            file.open("a");
            file.write(write.Messages.DIVIDER);
            file.close();
            return;
        case "ERROR_DIVIDER":
        case "ERROR":
        case "EXCEPTION":
            file.open("a");
            file.write(write.Messages.EXCEPTION_DIVIDER);
            file.close();
            return;
        default:
            break;
    };
    var lines = []
    if(arguments.length>0){
        for(var i = 1; i<arguments.length; i++){
        var line = Array.prototype.join.call(arguments[i], " ");
        lines.push("          \t        \t"+line+"\n");
        };
    }
    
   
    if(!(file.exists)){
        file.open("w");
        file.write(write.Messages.HEADER);
        file.close();
    }

    file.open("a");
    var logmsg = write.Messages.DATE() +"\t"+ Array.prototype.join.call(arguments[0], " ") +"\t"+ ((typeof __filepath == "undefined") ? "DEBUGGER" : (__filepath.match(/(\/[ \w]+){2}\..+$/g))) +"\t"+ write.Messages.USER() + ((lines!==[]) ? "\n" + lines.join("") : "");
    file.writeln(logmsg);
    file.close();
    return $.writeln(logmsg);
};

function _write(file, mode, sysMsg){
    file.open(mode);
    file.writeln(sysMsg);
    file.close();
}


var _date = function(){
    var D,Y,M,d,h,m,s,ms;
    D = new Date();
    Y = D.getFullYear();
    M = D.getMonth()+1;
    d = D.getDate();
    h = D.getHours();
    m = D.getMinutes();
    s = D.getSeconds();
    ms = D.getMilliseconds();
    (s<10) ? s="0"+s.toString() : s=s;
    var result = [Y,M,d].join("/") + "\t" + [h,m,s].join(":") + "." + ms.toString();
    return result
};

var _user = function(){
    if(aboutJS.config === undefined){
        return "SYSTEM";
    };
    return aboutJS.config.user.name;
};

var _script = function(){
    try {
        var s = app.activeScript.parent.name + "/" + app.activeScript.name;
    } catch (error) {
        var s = "DEVELOPMENT";
    };
    return s;
}



var Message = {
    HEADER : "DATA\tGODZINA\tKOMUNIKAT\tSKRYPT\tUZYTKOWNIK\n",
    USER : _user,
    EXCEPTION_DIVIDER : "==============================[ ERROR ]==============================[ ERROR ]==============================[ ERROR ]==============================",
    DIVIDER : "===================================================================================================================================================",
    SCRIPT : _script,
    DATE : _date,
    SYSTEMSTARTED : "System started.",
    DOCUMENT_OPENED : "Document opened: ",
    DOCUMENT_CLOSED : "Document closed: "
};
Message.__proto__ = null;
Message.toString = function(){
    return "Log messages enumerators";
};

write.Messages = Message;

module.exports.write = write;
//module.exports.Message = Message;

