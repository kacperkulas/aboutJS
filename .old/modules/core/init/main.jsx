module.exports.init = function(debug){
    debug = debug || false;
    for(var i = 0; i < builtIns.length; i++){
        try{
            aboutJS.require(builtIns[i]);
        }
        catch(err){
            
        }

    }

};

var builtIns = [
    "polyfills",
    "JSON",
    "log",
    "scripts"
];

var SystemStatus = {
    NOT_READY: 0,
    READY: 1,
    UPDATE_AVAILABLE: 2
};

var DebugMessages = {
    config: {
        ok: "Loaded user configuration.",
        error: "Error loading user configuration!"
    },
    coreModules: {
        ok: "Core module loaded: ",
        error: "Could not load module :",
        allOk: "All core modules loaded.",
        notAll: "CAUTION! Not all core modules could be loaded. See log for more details."
    },
    init: {
        started: "Init started.",
        done: "Init completed in "
    },
    s: "seconds."
};

afterInstallInit()

