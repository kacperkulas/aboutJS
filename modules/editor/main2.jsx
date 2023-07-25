var selection = aboutJS.require("selection");
var EditorStrategy = aboutJS.require("editor/strategy.jsx")
//new aboutJS.Enum("EMPTY_STRATEGY");
var strategies = [];
var strategypath = __root + "/modules/editor/strategies/";
var strategyConflictMessage = 'Konflikt sposobów przetwarzania!\
                            Obiekt "%object%" może zostać przetworzony następującymi sposobami:\
                            %applicable%\
                            Podaj numer strategii jakiej ma użyć edytor:';

var selectedpageitems = [];
var selectedstrategies = [];
var selecteduiconstructors = [];

function loadStrategies(force) {
    var _forceArg = Boolean(force) || false;
    var folder = Folder(strategypath);
    if (folder.exists == false) {
        throw new ReferenceError("Strategy path does not resolve to valid Folder object:\n" + strategypath);
    }
    var strategyFiles = folder.getFiles("*.jsx");
    strategyFiles.forEach(function (e) {
        try {
            strategies.push(new EditorStrategy(e.fullName));
            return
        } catch (err) {
            aboutJS.log(err.message);
            $.writeln(err.message, "\nline: ", err.line - 2, " : ", err.source.lines()[err.line - 2]);
            if (!_forceArg) {
                throw err
            };
        };
    });
    if (strategyFiles.length == strategies.length) {
        return true
    } else {
        aboutJS.log("Not all strategies could be loaded!");
        return false
    }
};

function unloadStrategies() {
    var ln = strategies.length;
    strategies = [];
    $.writeln("Unloaded ", ln, " strategies.");
    return true;
};

function determineStrategy(pageitem) {
    var applicable = [];
    strategies.forEach(function (e, i) {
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
        return strategies[applicable[0]];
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