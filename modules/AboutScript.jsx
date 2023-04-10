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

    this.init = function(installed = true){
        switch(installed){
            case true:
                var config = evalFile(Folder.asConfig + "/AboutAd.txt");
                for(p in config){
                    this[p] = config[p]
                }
                break;
            case false:

        }
    }
}

