// module.exports.init = function(){
    
// };

function afterInstallInit(){
    var _md = Folder.myDocuments.fullName;
    var _instlCfg = File(_md + "/aboutJS/user_config.txt");
    var JSON = aboutJS.require("JSON");

    var _o = $.evalFile(_instlCfg);
    $.bp();
}

var SystemStatus = {
    NOT_READY : 0,
    READY : 1,
    UPDATE_AVAILABLE : 2
};

var DebugMessages = {
    config : {
        ok : "Loaded user configuration.",
        error : "Error loading user configuration!"
    },
    coreModules : {
        ok : "Core module loaded: ",
        error : "Could not load module :",
        allOk : "All core modules loaded.",
        notAll : "CAUTION! Not all core modules could be loaded. See log for more details."
    },
    init : {
        started : "Init started.",
        done : "Init completed in "
    },
    s : "seconds."
};

afterInstallInit()

