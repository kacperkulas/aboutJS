var debug = aboutJS.require("debug");
var selection = aboutJS.require("selection");
var EditorStrategy = aboutJS.require("editor/strategy.jsx");
var UserInterface = aboutJS.require("ui");

function Editor(){

}

Editor.strategies = [];
Editor.strategypaths = [
    __root+"/modules/editor/strategies"
];

Editor.prototype = new Object.EMPTY("[object PageItemEditor]");
Editor.prototype.run = function(){

};

function loadStrategies(force) {
    var _forceArg = Boolean(force) || false;
    Editor.strategypaths.forEach(function(e,i,t){
        var folder = Folder(e);
        if(!folder.exists){
            return
        }else{
            var files = folder.getFiles("*.jsx");
            var sModules = files.map(function(e,i,t){
                return new EditorStrategy(e.fullName);
            });
            Editor.strategies.push(sModules);
        }
    });
    Editor.strategies = Editor.strategies.flatten();
    if(Editor.strategies.length > 0){
        debug.out("Editor: loaded ", Editor.strategies.length, " EditorStrategy modules.");
        return true
    }else{
        debug.out("Editor: no strategy has been loaded! Paths:\n", Editor.strategypaths.join("\n"));
        return false
    }
};

function unloadStrategies() {
    
    if(Editor.strategies.length == 0){
        debug.out("Nothing unloaded, Editor.strategies.length was 0.");
        return false;
    }

    var ln = Editor.strategies.length;
    Editor.strategies = [];
    debug.out("Unloaded ", ln, " strategies.");
    return true;
};

function determineStrategy(pageitem) {
    var applicable = [];
    Editor.strategies.forEach(function (e, i) {
        try {
            var test = e.canProcess(pageitem);
        } catch (error) {
            var test = false
        }
        if (test == true) {
            applicable.push(i);
            return
        } else {
            return
        }
    });

    if (applicable.length == 0) {
        return null
    };

    if (applicable.length == 1) {
        return Editor.strategies[applicable[0]];
    } else {
        var applicableList = applicable.map(function (e, i) {
            return i + 1 + " - " + e.name;
        });
        var pmsg = strategyConflictMessage.replace("%object%", (pageitem.name || pageitem.constructor.name)).replace("%applicable%", applicableList.join("\n"));
        var userChoice = prompt(pmsg, "1", "Konflikt strategii edytora");
        userChoice = Number(userChoice) - 1;
        if (0 <= userChoice <= applicable.length - 1) {
            return applicable[userChoice];
        } else {
            return null
        }
    }
};

function clearEditor(){
    selectedstrategies = [];
    selectedpageitems = [];
    selecteduiconstructors = [];
    return true;
};

function getEditableItems(){
    clearEditor();
    if(selection.items.length == 0){
        return
    };

    var dontCheck = [];
    selection.items.forEach(function(e,i,t){
        //jeśli wcześniejsza strategia miała w komponentach ten pitem, to elo.
        if(dontCheck.includes(e)){
            return
        }
        var strategy = determineStrategy(e);
        if(strategy == null){
            return //!!! Ważny punkt - nie odwalaj popeliny jak nie wiesz co robić, panie Editor.
        };

        var components = strategy.getComponents(e);
        if(typeof components != "undefined" || components != null){
            dontCheck.push.apply(dontCheck, components); //jeśli strategi posiada komponenty, wrzucaj do wyjątków detekcji.
        };

        var uistring = strategy.getUIString(e) //dej mie konstruktor do międzymordzia

        selectedpageitems.push(e);
        selectedstrategies.push(strategy);
        selecteduiconstructors.push(uistring);

        if(aboutJS.config.aboutJS.debugMode == true){
            var dmsg = [e, "id: ",e.id, "name: ", (e.name || "<"+e.constructor.name+">"), "\n",strategy, "\n", uistring, "\n"].join("");
            $.writeln(dmsg);
        };
    });

    if((selecteduiconstructors.length == selectedstrategies.length == selectedpageitems.length)==true){
        return true
    }
}