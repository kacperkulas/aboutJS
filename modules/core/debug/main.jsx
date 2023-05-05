var DebugManager = (function(){
    var _sessionID;
    var debugWorkers = [];
    var debugCache = {
        sessionLog:"",
        sessionMessages:[]
    };
    var logCharsPerLine = aboutJS.config.aboutJS.debugLogCharsPerLine;
    var logBreakCharacters = [".", ",", " ", "-"];
    var sessionHeader = ["Session ID:", _sessionID, "Active workers:", debugWorkers.length, "Logged messages:", debugCache.sessionMessages.length];
    var logHeader = ["Message identifier", "Message timestamp", "Worker", "Message data", "delta t"]



    function DebugWorker(){
        this.sessionIdentifier;
        this.messageCache = [];
    };

    function DebugMessage(){
        this.identifier;
        this.sessionIdentifier;
        this.timestamp;
        this.data=[];
        this.module;
        this.worker;
        this.description;
    };
    DebugMessage.prototype.__proto__ = null;
    DebugMessage.prototype.toString = function(){
        return "[Debug Message Packet "+this.identifier+"]";
    };

    DebugMessage.prototype.stringify = function(){
        var appendix = [this.identifier, this.timestamp, this.worker];

    }

    DebugMessage.prototype.create = function(timestamp, ...args){
        var dataItem = Array.prototype.join
    };

    

    
}())

DebugMessage._cutter = function(lengthArg, data){
    var length = lengthArg-1
    var logBreakCharacters = [".", ",", " ", "-"];
    if(data.constructor.name === "Array"){
        var stringData = data.join(" ");
    };
    if(data.constructor.name === "String"){
        var stringData = data;
    }
    stringData = stringData.replace(/\n/g, " ");
    var ct = Math.ceil(stringData.length/length); var last = stringData.length-(Math.floor(stringData.length/length)*length);
    var initialResult = [];
    for(var i = 0; i <= ct; i++){
        if(i==ct){
            initialResult.push(stringData.substr(i*length, last));
            break;
        }
        initialResult.push(stringData.substr(i*length, length));
    };
    for(var i = 0; i < initialResult.length; i++){
        var lr,tr,nr;
        tr=initialResult[i]
        if(i==0){nr=initialResult[i+1]};
        if(i>0&&i<initialResult.length-1){lr=initialResult[i-1]; nr=initialResult[i+1]};
        if(i==initialResult.length-1){lr=initialResult[i-1]}

        if(tr.split(" ").pop().length)
    }
    var result = initialResult.join("\r");
    return result;
}
 "ddd".sub

