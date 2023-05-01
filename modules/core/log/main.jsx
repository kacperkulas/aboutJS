

/**
 * Writes message to the log file. Arguments are concatenated, with date, caller and user in the resulting message.
 * @returns {any}
 */

function write(){
    var message = Array.prototype.join.call(arguments, " ");
    var file = File(__local+"/aboutJS_log.txt");
    if(!(file.exists)){
        file.open("w");
        file.write(write.Messages.HEADER);
        file.close();
    }

    file.open("a");
    var logmsg = write.Messages.DATE() +"\t"+ message +"\t"+ ((typeof __filepath == "undefined") ? "DEBUGGER" : (__filepath.match(/(\/[ \w]+){2}\..+$/g))) +"\t"+ write.Messages.USER();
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
    DIVIDER : "=====================================================================================================================================================",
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

