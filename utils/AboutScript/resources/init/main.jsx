function _checkStatus(){
    var isInstalled = (File(Folder.myDocuments.fullName + "/aboutScript/config.txt").exists && File(Folder.myDocuments.fullName + "/aboutScript/AboutScript.jsx").exists);
    if(!isInstalled){
         return SystemStatus.NOT_INSTALLED;
    };
    var version = Folder(_config.folders.root + "/modules/AboutScript").getFiles("*.version")[0].name.split(".")[0];
    if(isInstalled && version == _config.version){
         return SystemStatus.INSTALLED_READY;
    };
    if(isInstalled && version != _config.version){
         return SystemStatus.INSTALLED_NEED_UPDATE;
    };
 };

 function _loadCfg(){
     var cfgFile = File(Folder.myDocuments.fullName + "/aboutScript/config.txt");
     cfgFile.open("r");
     var cfgString = cfgFile.read();
     cfgFile.close();
     var config = eval(cfgString) || {};
     config.__proto__ = null;
     config.toString = function(){
         return "system configuration"
     };
     _version = config.version;
     return config;
 };

 function _install() {
     //zrobić ui

     var _userCnfrm = confirm(_predefMsgs.installFnc.welcome, false);
     if (!_userCnfrm) {
         return alert(_predefMsgs.installFnc.abort);
     }

    
     switch(arguments[0]){
         case "r":
             var _installFolder = Folder(_config.root);
             break;
         default:
             alert(_predefMsgs.installFnc.chooseFolder);
             var _installFolder = Folder.selectDialog();
             break;
     };
     
     var _localFolder = new Folder(Folder.myDocuments + "/aboutScript");
     _localFolder.create();
     var iconfig = new Object({
         version : Folder(_installFolder.fullName + "/modules/AboutScript").getFiles("*.version")[0].name.split(".")[0],
         user : {
             name : app.userAdobeId.split("@")[0],
             id : app.userGuid,
         },
         fs : File.fs.substring(0,3).toLowerCase(),
         folders : {
             root : _installFolder.fullName,
             local : Folder.myDocuments.fullName + "/aboutScript",
             modules : _installFolder.fullName + "/modules",
             scripts : _installFolder.fullName + "/scripts",
             projects : _installFolder.fullName + "/projects",
             indesign : {
                 path : app.filePath.fullName,
                 scripts :{
                     panel : app.scriptPreferences.scriptsFolder.fullName,
                     startup : app.filePath.fullName + "/Scripts/startup scripts"
                 }
             }
         },
         scripts : {

         }
     });
     var configStr = iconfig.toSource();
     var configFile = new File(_localFolder.fullName + "/config.txt");
     configFile.open("w");
     configFile.write(configStr);
     configFile.close();

     var _alias;
     (iconfig.fs == "win") ? _alias = ".LNK" : _alias = ".symlink";
     File(_installFolder.fullName + "/modules/AboutScript/AboutScript.jsx").copy(Folder.myDocuments.fullName + "/aboutScript/AboutScript.jsx");
     if(File(Folder.myDocuments.fullName + "/aboutScript/AboutScript.jsx" + _alias).exists == false){
         File(app.filePath.fullName + "/Scripts/startup scripts/AboutScript.jsx").createAlias(Folder.myDocuments.fullName + "/aboutScript/AboutScript.jsx" + _alias);
     };
     
     alert(_predefMsgs.installFnc.success);
     return;
 };

 function _initMain(){
     _config = _loadCfg();
     
     var stts = _checkStatus();
     switch(stts){
         case SystemStatus.NOT_INSTALLED:
             _install();
             return;
         case SystemStatus.INSTALLED_NEED_UPDATE:
             alert(_predefMsgs.initFnc.update);
             var todelete = Folder(_config.folders.local).getFiles();
             for(var i = todelete.length-1; i > 0 ; i--){
                 todelete[i].remove();
             }
             Folder(_config.folders.local).remove();
             File(_config.folders.indesign.startup + "/AboutScript.jsx").remove();
             _install("r");
             alert(_predefMsgs.initFnc.update_success);
             return;
         case SystemStatus.INSTALLED_READY:
             _exports.__proto__ = null;
             _exports.toString = function(){
                 return "aboutScript Engine ver. " + _config.version.replace(/_/g, ".");
             };

             //cache funkcji require
             require["cache"] = {};
             require.cache.__proto__ = null;
             require.cache.toString = function(){
                 return "[modules Cache]";
             };
            //ścieżki systemu plików gdzie require ma szukać identyfikatorów - inicjalizowane tylko wtedy kiedy system jest gotowy i config nie jest niezdefiniowany.
             require["paths"] = [
                 _config.folders.modules,
                 _config.folders.root,
                 _config.folders.local,
                 $.fil
             ];

             _exports["config"] = _config;
             _exports["log"] = require("Log").log;
             _exports["scripts"] = require("Scripts");

             //polyfills
             var _polyfills = require("AboutScript/resources/polyfills");
             _polyfills.main();
             var exports = _exports;
             return exports;
     };
 }