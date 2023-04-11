//@include "./imports.jsx"
//@targetengine "AboutScript"


const as = new AboutScript();


//DEFINICJE KLAS
/**
 * Klasa reprezentująca opcje dostępu do struktury plików w AboutAd
 */
function AboutScript(){
    return AboutScriptConstructor();
};

function AboutScriptConstructor(){

    this.installed = File(Folder.startupscripts + "/AboutScript.jsx").exists;

    function install(){
        alert("System nie jest zainstalowany\nWybierz lokalizację plików AboutScript na serwerze.");
        var installfolder = Folder.selectDialog("Wybierz lokalizację plików systemu na serwerze");
        var localFolder = new Folder(Folder.myDocuments + "/AboutScript");
        localFolder.create();
        File(installfolder + "/modules/AboutScript.jsx").copy(Folder.startupscripts);
        File(installfolder + "/config/templates/AboutScript.txt").copy(localFolder);
        init(localFolder);
        this.user.name = app.userAdobeId.split("@")[0];
        this.user.id = app.userGuid;
        this.fs = File.fs;
        this.folders.root = installfolder.path;
        this.folders.modules = this.folders.root + "/modules";
        this.folders.scripts = this.folders.root + "/scripts";
        this.folders.config = this.folders.root + "/config";
        this.folders.documents = Folder.myDocuments;
    };

    function init(){
        var configFolder = Folder.asConfig || arguments[0];
        var config = evalFile(configFolder + "/AboutScript.txt");
        for(p in config){
            this[p] = config[p]
        }
    };
}

