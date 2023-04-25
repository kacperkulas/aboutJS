
//@targetengine "main"

//Folder.localConfig = Folder("This value will automatically change");
Folder.localConfig = Folder("~/Documents/AboutScript");
switch (app.name) {
    case "Adobe InDesign":
        Folder.startupscripts = Folder(Folder.startup.fullName + "/Scripts/startup scripts");
        break;
    case "Adobe Photoshop":
        Folder.startupscripts = Folder(Folder.commonFiles.fullName + "/Adobe/Startup Scripts CC/Adobe Photoshop");
        break;
}

// function blankObject(_a) {
//     _a.__proto__ = null;
//     _a.constructor = null;
//     _a.valueOf = function (){
//         return "AboutScript Engine " + as.version;
//     };
//     delete a.__proto__, a.constructor;
// };


const a$ = new AboutScript();

$.bp();



/**
 * Implementuje klasę AboutScript. Przy pierwszym uruchomieniu kopiuje potrzebne pliki z folderu instalacyjnego.
 * @returns {any}
 */
function AboutScript() {

    return new AboutScriptConstructor();

    function AboutScriptConstructor() {

        var installed = File(Folder.startupscripts.fullName + "/AboutScript.jsx").exists;
        $.writeln("installed = ", installed); //DEBUG

        switch (installed) {
            case true:
                var construct = {};
                construct.__proto__ = null;
                construct.constructor = null;
                construct.valueOf = function () {
                    return "[object AboutScript]";
                };
                delete construct.__proto__;
                delete construct.constructor;
                init.call(construct);
                return construct;

            case false:
                install();
                break;
        }

        function install() {
            alert("System nie jest zainstalowany\nWybierz lokalizację plików AboutScript na serwerze.");
            var installfolder = Folder.selectDialog("Wybierz lokalizację plików systemu na serwerze");
            var localFolder = new Folder(Folder.myDocuments + "/AboutScript");
            localFolder.create();
            File(installfolder.fullName + "/config/templates/AboutScript.txt").copy(localFolder.fullName + "/AboutScript.txt");

            Folder.localConfig = localFolder;

            var frameObject = init("install");

            frameObject.user.name = app.userAdobeId.split("@")[0];
            frameObject.user.id = app.userGuid;
            frameObject.fs = File.fs;
            frameObject.folders.root = installfolder.fullName;
            frameObject.folders.modules = frameObject.folders.root + "/modules";
            frameObject.folders.scripts = frameObject.folders.root + "/scripts";
            frameObject.folders.config = frameObject.folders.root + "/config";
            frameObject.folders.local = localFolder.fullName;
            frameObject.folders.documents = Folder.myDocuments.fullName;

            switch (app.name) {
                case "Adobe Photoshop":
                    // frameObject.folders.photoshop.path = Folder.startup.fullName;
                    // frameObject.folders.photoshop.scripts.user = Folder.startup.fullName + "/Presets/Scripts";
                    // frameObject.folders.photoshop.scripts.startup = Folder.commonFiles.fullName + "/Adobe/Startup Scripts CC/Adobe Photoshop";
                    // frameObject.folders.indesign.path = Folder.startup.fullName.replace("Photoshop", "InDesign");
                    // frameObject.folders.indesign.scripts.user = ;
                    // frameObject.folders.indesign.scripts.startup = Folder.startup.fullName.replace("Photoshop", "InDesign") + "/Scripts/startup scripts";
                    break;
                case "Adobe InDesign":
                    File(installfolder + "/modules/AboutScript.jsx").copy(Folder.startupscripts.fullName + "/AboutScript.jsx")
                    frameObject.folders.indesign.path = app.filePath.fullName;
                    frameObject.folders.indesign.scripts.user = app.scriptPreferences.scriptsFolder.path;
                    frameObject.folders.indesign.scripts.startup = frameObject.folders.indesign.path + "/Scripts/startup scripts";
                    frameObject.folders.photoshop.path = Folder.startup.fullName.replace("InDesign", "Photoshop");
                    frameObject.folders.photoshop.scripts.user = frameObject.folders.photoshop.path + "/Presets/Scripts";
                    frameObject.folders.photoshop.scripts.startup = Folder.commonFiles.fullName + "/Adobe/Startup Scripts CC/Adobe Photoshop";
                    break;
            }

            frameObject.installed = true;
            if (frameObject.admin.admins.indexOf(frameObject.user.id) == -1) {
                delete frameObject.admin;
            }

            for (p in frameObject) {
                if (frameObject.config.hasOwnProperty(p)) {
                    frameObject.config[p] = frameObject[p];
                };
            };

            var localConfig = File(localFolder.fullName + "/AboutScript.txt");
            localConfig.open("w");
            localConfig.write(frameObject.config.toSource());
            localConfig.close();
            var localAS = File(Folder.startupscripts.fullName + "/AboutScript.jsx");
            localAS.open("e");
            var newAS = localAS.read();
            localAS.close()
            newAS = newAS.replace("This value will automatically change", localFolder.fullName);
            newAS = newAS.replace("//@targetengine \"main\"", "//@targetengine \"AboutScript\"")
            localAS.open("w");
            localAS.write(newAS);
            localAS.close();

            alert("Instalacja zakończona!\nUruchom ponownie program aby uruchomić silnik.");
        };

        function init() {

            var config = $.evalFile(File(Folder.localConfig.fullName + "/AboutScript.txt"));
            switch (arguments[0]) {
                case "install":
                    return config;
                default:
                    for (p in config) {
                        this[p] = config[p];
                    }
                    this.config = config;
                    break;
            };
        };

        function _initModules() {
           

        }

    };
};

/**
 * zapisuje obecny stan obiektu klasy do pliku konfiguracyjnego.
 * @returns {void}
 */
AboutScript

// AboutScript.onPropertyChangeCallback = function(name, oldValue, newValue){
//     if (typeof newValue == typeof oldValue){
//         as.config[name] = newValue;
//         AboutScript.saveConfig();
//         return newValue;
//     }
// };


/**
 * ładuje do stosu pliki modułów znajdujące się w folderze głównym, tj. AboutScript/modules. Pliki modułów muszą mieć w pierwszej linii w pliku komentarz "//loadorder:[Number]", gdzie [Number] to zero-based kolejność w jakiej powinny być wczytywane, aby uniknąć ewentualnych kolizji zależności.
 * @returns {void}
 */
AboutScript.prototype.loadModules = function () {
    var modulesFolder = Folder(as.folders.modules);
    var toLoad = modulesFolder.getFiles("*.jsx");
    var loadOrder = {};

    for (var i = 0; i < toLoad.length; i++) {
        toLoad[i].open("r");
        var orderFromFile = toLoad[i].readln().replace("//loadorder:", "");
        toLoad[i].close();
        if (loadOrder.hasOwnProperty(orderFromFile) && loadOrder[orderFromFile].constructor.name == "Array") {
            loadOrder[orderFromFile].push(toLoad[i]);
        };
        if (loadOrder.hasOwnProperty(orderFromFile) && loadOrder[orderFromFile].constructor.name != "Array") {
            var previousValue = loadOrder[orderFromFile];
            loadOrder[orderFromFile] = [previousValue, toLoad[i]];
        };
        if (loadOrder.hasOwnProperty(orderFromFile) == false) {
            loadOrder[orderFromFile] = toLoad[i];
        };
    };

    for (var i = 0; i < toLoad.length; i++) {
        if (loadOrder[i].constructor.name == "Array") {
            for (var a = 0; a < loadOrder[i].length; a++) {
                $.evalFile(loadOrder[i][a]);
            }
            continue;
        }
        $.evalFile(loadOrder[i]);
    };
};



/**
 * Zwraca nazwę klasy AboutScript
 * @overrides Object.toString();
 * @returns {string}
 */
AboutScript.prototype.toString = function () {
    return "[object AboutScript]";
};



