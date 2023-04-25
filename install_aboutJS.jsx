//@targetengine "main"

var installer = function (){
    
    var _msgs = {
        welcome : "Framework aboutJS nie został jeszcze zainstalowany na Twoim komputerze.\nJeśli chcesz przeprowadzić teraz instalację - potwierdź ten komunikat.",
        abort : "Instalacja została przerwana.",
        chooseFolder : "Wybierz folder z plikami aboutJS, znajdujący się na serwerze lokalnym Twojego oddziału.\nInstalator utworzy dodatkowo folder dla lokalnych plików w katalogu \"Dokumenty\" Twojego komputera.",
        success : "Instalacja zakończona.\nUruchom ponownie program inDesign. Dzięki!"
    };
    
    var _mdp = Folder.myDocuments.fullName;

    var _cnf = confirm(_msgs.welcome);
    if(!(_cnf)){
        return alert(_msgs.abort);
    };

    alert(_msgs.chooseFolder);

    var root = Folder.selectDialog("Lokalizacja głównego folderu");
    Folder(_mdp + "/aboutJS").create();
    File(_mdp+"/aboutJS/root").createAlias(root.fullName);
    File(_mdp+"/aboutJS/root").hidden = true;
    File(root+"/modules/core/aboutJS.jsx").copy(_mdp+"/aboutJS/aboutJS.jsx");
    File(app.filePath+"/Scripts/startup scripts/aboutJS.jsx").createAlias(_mdp+"/aboutJS/aboutJS.jsx");
    File(_mdp+"/aboutJS/user_config.txt").open("w");

    var _usr = {
        name : app.userAdobeId.split("@")[0],
        uid : app.userGuid,
        serial : app.serialNumber,
        path : root.fullName,
        debug : false,
        useCustomRequirePaths : false,
        requirePaths : [],
        

    };

    var strUsr = _usr.toSource();

    File(_mdp+"/aboutJS/user_config.txt").write(strUsr);
    File(_mdp+"/aboutJS/user_config.txt").close();

    
    
    

    return alert(_msgs.success);
};

installer();