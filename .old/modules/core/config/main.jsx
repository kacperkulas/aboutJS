aboutJS.require("polyfills");
var JSON = aboutJS.require("JSON");
// var log = aboutJS.require("log");

var ConfigFile = {
    DEFAULT: aboutJS.require.resolve("/config/default.json"),
    LOCAL: __local+"/user_config.json"
};

var Config = (function(){

    var _stringData;

    var _getData = function(){
        if(!(File(ConfigFile.LOCAL).exists)){
            var _def = File(ConfigFile.DEFAULT);
            _def.open("r");
            var _defstr = _def.read();
            _def.close();
            var temp = JSON.parse(_defstr);
            putUserValues(temp);
            _defstr = JSON.stringify(temp);
            var _loc = File(ConfigFile.LOCAL);
            _loc.open("w");
            _loc.write(_defstr);
            _loc.close();
        };
        var _file = File(ConfigFile.LOCAL);
        _file.open("r");
        var _data = _file.read();
        _file.close();
        return _data;
    };

    
    function putUserValues(config){
        config.user.name = app.userAdobeId.split("@")[0];
        config.user.guid = app.userGuid;
        config.user.fs = File.fs.substring(0,3).toLowerCase();
        //config.indesign.serial = app.serialNumber;
        config.indesign.scriptsFolder = app.scriptPreferences.scriptsFolder.fullName;
        config.indesign.startupScriptsFolder = app.filePath + "/Scripts/startup scripts";
        return;
    }
    
    _stringData = _getData();

    function load(){
        function reviver(k,v){
            var name = k;
            if(v.constructor.name == "Object"){
                v.__proto__ = null;
                v.toString = function(){return name+" Configuration"};
                return v
            };
            return v
        }
        var cfg = JSON.parse(_stringData, reviver);
        cfg.toString = function(){return "aboutJS Framework Configuration"};
        cfg.save = save;
        cfg.reload = reload;
        return cfg;
    };

    function save(){

        var saveString = JSON.stringify(aboutJS.config);
        var userFile = File(ConfigFile.LOCAL);
        if(userFile.exists == false){
            $.writeln("Local config file does not exist!");
            return
        }
        userFile.open("w");
        userFile.write(saveString);
        userFile.close();
        return $.writeln("Local configuration saved successfully.")
    };

    function reload(){
        delete aboutJS.config;
        delete aboutJS.modules.config.data;
        _stringData = _getData();
        aboutJS.config = load();
        return $.writeln("Configuration reloaded.")
    }

    var api = {
        data : load(),
        save : save,
        reload : reload
    };
    api.__proto__ = null;
    api.toString = function(){return "aboutJS Config Loader"};

    return api;

})();

module.exports = Config;

//$.bp();

//module.exports = Config;
