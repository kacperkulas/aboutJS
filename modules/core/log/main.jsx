module.exports.log = function(){
    var logFile = File(aboutScript.config.folders.local + "/aboutScript_log.txt");
    if(!logFile.exists){
        logFile.open("w");
        logFile.writeln("DATA\tGODZINA\tKOMUNIKAT\tSKRYPT\tUZYTKOWNIK");
        logFile.close();
    };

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
    }

    var _script;
    try{
        _script = app.activeScript.name;
    }
    catch(e){
        _script = "DEBUG";
    };

    var args = "";
    for(var i = 0; i < arguments.length; i++){
        if(arguments[i] == "/="){
            logFile.open("a");
            logFile.writeln("=====================================================================================================================================================");
            logFile.close();
            continue;
        };
        if(arguments[i] == "/-"){
            logFile.open("a");
            logFile.writeln("---------------------------------------------------------------------------------");
            logFile.close();
            continue;
        }
        args = args + arguments[i] + " ";
    };

    var message = _date() + "\t" + args + "\t" + _script + "\t" + aboutScript.config.user.name;
    logFile.open("a");
    logFile.writeln(message);
    logFile.close();
    return $.writeln(message);
};