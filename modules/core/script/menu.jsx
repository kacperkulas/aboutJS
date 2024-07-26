var _e = new Object.EMPTY("Script Wrapper");
var init = (function () {

    /*
    Code for Import https://scriptui.joonas.me — (Triple click to select): 
    {"activeId":19,"items":{"item-0":{"id":0,"type":"Dialog","parentId":false,"style":{"enabled":true,"varName":null,"windowType":"Dialog","creationProps":{"su1PanelCoordinates":false,"maximizeButton":false,"minimizeButton":false,"independent":false,"closeButton":true,"borderless":false,"resizeable":false},"text":"Dialog","preferredSize":[0,0],"margins":16,"orientation":"column","spacing":10,"alignChildren":["fill","top"]}},"item-1":{"id":1,"type":"TreeView","parentId":18,"style":{"enabled":true,"varName":"folderPanel","preferredSize":[200,0],"alignment":"fill"}},"item-2":{"id":2,"type":"TreeItem","parentId":1,"style":{"enabled":true,"varName":"folderN","text":"Folder1"}},"item-4":{"id":4,"type":"TreeItem","parentId":2,"style":{"enabled":true,"varName":"FileN","text":"File1"}},"item-6":{"id":6,"type":"Panel","parentId":13,"style":{"enabled":true,"varName":"scriptPanel","creationProps":{"borderStyle":"etched","su1PanelCoordinates":false},"text":"Skrypt","preferredSize":[460,200],"margins":10,"orientation":"column","spacing":10,"alignChildren":["fill","top"],"alignment":null}},"item-7":{"id":7,"type":"StaticText","parentId":9,"style":{"enabled":true,"varName":"scriptName","creationProps":{"truncate":"none","multiline":false,"scrolling":false},"softWrap":false,"text":"nazwa_skryptu.jsx","justify":"left","preferredSize":[0,0],"alignment":"fill","helpTip":null}},"item-9":{"id":9,"type":"Group","parentId":6,"style":{"enabled":true,"varName":null,"preferredSize":[0,0],"margins":0,"orientation":"row","spacing":10,"alignChildren":["left","top"],"alignment":null}},"item-10":{"id":10,"type":"Checkbox","parentId":9,"style":{"enabled":true,"varName":null,"text":"Wczytaj jako szybki skrypt","preferredSize":[0,0],"alignment":"top","helpTip":null,"checked":false}},"item-11":{"id":11,"type":"Divider","parentId":9,"style":{"enabled":true,"varName":null}},"item-13":{"id":13,"type":"Group","parentId":18,"style":{"enabled":true,"varName":null,"preferredSize":[0,0],"margins":0,"orientation":"row","spacing":10,"alignChildren":["center","fill"],"alignment":"top"}},"item-14":{"id":14,"type":"Group","parentId":6,"style":{"enabled":true,"varName":"execGroup","preferredSize":[0,0],"margins":0,"orientation":"column","spacing":0,"alignChildren":["fill","center"],"alignment":"left"}},"item-15":{"id":15,"type":"EditText","parentId":19,"style":{"enabled":true,"varName":"argsText","creationProps":{"noecho":false,"readonly":false,"multiline":false,"scrollable":false,"borderless":false,"enterKeySignalsOnChange":false},"softWrap":false,"text":"","justify":"left","preferredSize":[408,0],"alignment":null,"helpTip":null}},"item-16":{"id":16,"type":"Button","parentId":19,"style":{"enabled":true,"varName":"okBtn","text":"Wykonaj","justify":"center","preferredSize":[89,0],"alignment":null,"helpTip":null}},"item-17":{"id":17,"type":"EditText","parentId":6,"style":{"enabled":true,"varName":"scriptDesc","creationProps":{"noecho":false,"readonly":true,"multiline":true,"scrollable":false,"borderless":true,"enterKeySignalsOnChange":false},"softWrap":true,"text":"12345678901234567890123456789012345678901234567890123456789012345678901234567890","justify":"left","preferredSize":[550,90],"alignment":null,"helpTip":null}},"item-18":{"id":18,"type":"Group","parentId":0,"style":{"enabled":true,"varName":null,"preferredSize":[0,0],"margins":0,"orientation":"row","spacing":10,"alignChildren":["center","top"],"alignment":null}},"item-19":{"id":19,"type":"Group","parentId":14,"style":{"enabled":true,"varName":null,"preferredSize":[0,0],"margins":0,"orientation":"row","spacing":29,"alignChildren":["left","center"],"alignment":"left"}}},"order":[0,18,1,2,4,13,6,9,7,11,10,17,14,19,15,16],"settings":{"importJSON":true,"indentSize":false,"cepExport":false,"includeCSSJS":true,"showDialog":false,"functionWrapper":true,"afterEffectsDockable":false,"itemReferenceList":"var"}}
    */

    // DIALOG
    // ======
    var dialog = new Window("dialog");
    dialog.text = "Dialog";
    dialog.orientation = "column";
    dialog.alignChildren = ["fill", "top"];
    dialog.spacing = 10;
    dialog.margins = 16;


    // GROUP1
    // ======
    var group1 = dialog.add("group", undefined, { name: "group1" });
    group1.orientation = "row";
    group1.alignChildren = ["center", "top"];
    group1.spacing = 10;
    group1.margins = 0;

    // FOLDERPANEL
    // ===========

    var folderPanel = group1.add("treeview", [0, 0, 200, 212], undefined, { name: "folderPanel" });
    folderPanel.alignment = ["center", "fill"];

    var _directory = getDirectory();
    Object.keys(_directory).forEach(function (dir) {
        var cd = folderPanel.add("node", dir);
        var ls = _directory[dir];
        ls.forEach(function (file) {
            var script = cd.add("item", file.name);
            script.path = file.fullName;
        })
    });

    folderPanel.addEventListener("change", function () {
        if (typeof folderPanel.selection.path != "undefined") {
            _e.name = folderPanel.selection.text;
            _e.dir = folderPanel.selection.parent.text;
            try {
                var meta = require.local("scripts/menu/" + folderPanel.selection.parent.text + "/" + folderPanel.selection.text);
                scriptName.text = meta.info.name;
                scriptDesc.text = meta.info.description;
            } catch (err) {
                scriptName.text = folderPanel.selection.text.split(".")[0];
                scriptDesc.text = "Data modyfikacji:" + File(folderPanel.selection.path).modified.toLocaleString();
            }
        }
    })




    // GROUP2
    // ======
    var group2 = group1.add("group", undefined, { name: "group2" });
    group2.orientation = "row";
    group2.alignChildren = ["center", "fill"];
    group2.spacing = 10;
    group2.margins = 0;
    group2.alignment = ["center", "top"];

    // SCRIPTPANEL
    // ===========
    var scriptPanel = group2.add("panel", undefined, undefined, { name: "scriptPanel" });
    scriptPanel.text = "Skrypt";
    scriptPanel.preferredSize.width = 460;
    scriptPanel.preferredSize.height = 200;
    scriptPanel.orientation = "column";
    scriptPanel.alignChildren = ["fill", "top"];
    scriptPanel.spacing = 10;
    scriptPanel.margins = 10;

    // GROUP3
    // ======
    var group3 = scriptPanel.add("group", undefined, { name: "group3" });
    group3.orientation = "row";
    group3.alignChildren = ["left", "top"];
    group3.spacing = 10;
    group3.margins = 0;

    var scriptName = group3.add("statictext", undefined, undefined, { name: "scriptName" });
    scriptName.text = "Brak zaznaczenia";
    scriptName.alignment = ["left", "fill"];

    // var divider1 = group3.add("panel", undefined, undefined, {name: "divider1"}); 
    //     divider1.alignment = "fill"; 

    var checkbox1 = group3.add("checkbox", undefined, undefined, { name: "checkbox1" });
    checkbox1.text = "Wczytaj jako szybki skrypt";
    checkbox1.alignment = ["right", "top"];
    // checkbox1.addEventListener("click", function(){
    //     if(isQuickScript(folderPanel.selection)){
    //         removeQuickScript();
    //     }else{
    //         removeQuickScript();
    //         makeQuickScript(folderPanel.selection);
    //     }
    // })

    // SCRIPTPANEL
    // ===========
    var scriptDesc = scriptPanel.add('edittext {properties: {name: "scriptDesc", readonly: true, multiline: true, borderless: true}}');
    scriptDesc.text = "";
    scriptDesc.preferredSize.width = 550;
    scriptDesc.preferredSize.height = 90;

    // EXECGROUP
    // =========
    var execGroup = scriptPanel.add("group", undefined, { name: "execGroup" });
    execGroup.orientation = "column";
    execGroup.alignChildren = ["fill", "center"];
    execGroup.spacing = 0;
    execGroup.margins = 0;
    execGroup.alignment = ["left", "top"];

    // GROUP4
    // ======
    var group4 = execGroup.add("group", undefined, { name: "group4" });
    group4.orientation = "row";
    group4.alignChildren = ["left", "center"];
    group4.spacing = 29;
    group4.margins = 0;
    group4.alignment = ["left", "center"];

    var argsText = group4.add('edittext {properties: {name: "argsText"}}');
    argsText.preferredSize.width = 408;
    argsText.text = "[opcjonalne]";
    argsText.addEventListener("focus", function () { argsText.text = "" });

    var okBtn = group4.add("button", undefined, undefined, { name: "okBtn" });
    okBtn.text = "Wykonaj";
    okBtn.preferredSize.width = 89;
    okBtn.addEventListener("click", function () {

        _e.args = (argsText.text == "[opcjonalne]") ? "" : argsText.text;
        return dialog.close(1);
    })

    // ITEM REFERENCE LIST ( Info: http://jongware.mit.edu/Sui/index_1.html ) 
    dialog.items = {
        folderPanel: folderPanel, // treeview
        scriptPanel: scriptPanel, // panel
        scriptName: scriptName, // statictext
        scriptDesc: scriptDesc, // edittext
        execGroup: execGroup, // group
        argsText: argsText, // edittext
        okBtn: okBtn // button
    };
    dialog.itemsArray = [folderPanel, scriptPanel, scriptName, scriptDesc, execGroup, argsText, okBtn];


    return dialog;

});

var Script = require("script");

function getDirectory() {
    var dirObject = new Object.EMPTY("aboutJS Script Folder");
    var scriptFolders = Script.dir.getFiles().whose({ constructor: { name: "Folder" } });
    scriptFolders.forEach(function (folder) {
        var scripts = folder.getFiles("*.jsx");
        dirObject[folder.displayName] = scripts;
    });
    return dirObject;
}

function getScriptData() {
    var _args = Array.prototype.slice.call(arguments);
    switch (_args.length) {
        case 1:
            if (File(_args[0]).exists == false) {
                break
            } else {
                var _module = require.local(_args[0]);
                return [_module.info.name, _module.info.description, _module.run];
            }
        case 2:

    }
    return undefined
};

function isQuickScript(obj) {
    if (aboutJS.quickscript.fullName == obj.path) {
        return true
    } else {
        return false
    }
};

function makeQuickScript(obj) {
    var qs = Object.EMPTY("QuickScript");
    qs.name = obj.text;
    qs.fullName = obj.path;
    try {
        qs.api = require.local(obj.path);
    } catch (er) {
        this.alert("Nie można załadować skryptu.\nPlik do którego odnosi się skrypt nie jest prawidłowym modułem aboutJS.")
        return false
    }
    if (typeof qs.api.run != "function" || typeof qs.api.main != "function") {
        this.alert("Nie można załadować skryptu.\nModuł skryptu nie posiada publicznej metody run() lub main().\n(typeof module.exports.(run/main) != function)")
        return false
    }
    aboutJS.quickscript = qs;
    return true
}

function removeQuickScript() {
    aboutJS.quickscript = null;
}
module.exports = _e;
module.exports.run = function(){
    var fn = require.local("scripts/menu/" + module.exports.dir + "/" + module.exports.name);
    var exec;
    switch(true){
        case typeof fn.run == "function":
            exec = fn.run;
            break;
        case typeof fn.main == "function":
            exec = fn.main;
            break;
        default:
            exec = File(require.resolve("scripts/menu/" + module.exports.dir + "/" + module.exports.name));
            break;
    }
    return app.doScript(exec, ScriptLanguage.JAVASCRIPT, module.exports.args.split(","), UndoModes.FAST_ENTIRE_SCRIPT, "(aboutJS) Wykonaj skrypt:" + module.exports.name);
};
module.exports.show = function () {
    var modal = init();
    var choice = modal.show();
    if (choice == 1) {
        return module.exports.run();
    }
}