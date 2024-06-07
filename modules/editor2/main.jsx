//var selection = require("selection");
var UIComponent = require("ui2").UIComponent;

function Editor() {

};

Editor.run = function (overrideSelection) {

    Editor.ui = new UIComponent();
    
    if (!!overrideSelection == false) {
        var queuedItems = getSelectionEditables();
    } else {
        var queuedItems = [getProcess(overrideSelection)];
    }
    if (queuedItems.length > 0) {
        queuedItems.forEach(function (item) {
            if (item.type == "custom") {
                Editor.ui.addCustom(item.fnc, item.data, item.parent);
            } else {
                Editor.ui.add(item.type, item.label, item.text, item.parent);
            }
        });
        var results = Editor.ui.show();
        queuedItems.forEach(function (item, itemindex) {
            var setter = function () { item.set(results[itemindex]) };
            app.doScript(setter, ScriptLanguage.JAVASCRIPT, undefined, UndoModes.ENTIRE_SCRIPT, "Edytowanie obiektu (aboutJS)");
        });
        return;
    } else {
        switch (true) {
            case app.selection.length > 0:
                aboutJS.beep();
                return Editor.run("pageitems/TextFrame");
            default:
                return Editor.run("specials/document");
        }
        //tu logika jak nie ma zaznaczonych elementów.
    }
}

/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

function getSelectionEditables() {
    var selection = [];
    var parents = [app.selection].flatten();
    parents.forEach(function (parent) {
        var parentGroup = nameOf(parent);
        if (parent.allPageItems.length == 0) {
            selection.push(getProcess(parent, parentGroup));
        } else {
            var apgi = [parent.allPageItems.map(function (pageitem) {
                return getProcess(pageitem, parentGroup);
            }), getProcess(parent, parentGroup)];
            selection.push(apgi);
        }
    });
    return selection.flatten().nonEmpty().unique();
}

function nameOf(item) {
    return ((Object.prototype.hasOwnProperty("name") == true) ? item.name : ((item.constructor.name == "TextFrame") ? "TextFrame" : item.constructor.name)) + "[" + ((typeof item.id != "undefined")?item.id:"OOP")  + "]";
}

function getProcess(item, parent) {
    var dataChunk = new Object.EMPTY("Editor QueuedItem: " + item);
    var process, qName;

    if (typeof item == "string" && !!parent == false) {
        qName = item;
    } else {
        var alias = getItemAlias(item.name, item);
        if (alias == null) {
            qName = item.name;
        } else {
            qName = alias;
        }
    }

    try {
        process = require.local("editor2/pageitems/" + qName + ".jsx");
    } catch (err) {
        if (err.message.split(":")[0] == "ResolveError") {
            return null
        } else {
            throw err
        }
    }
    dataChunk.process = process;
    dataChunk.reference = item;
    dataChunk.parent = parent;
    dataChunk.type = process.ui.type;

    if (dataChunk.type == "custom") {
        dataChunk.fnc = process.ui.constructor;
        dataChunk.data = process.get.call(item);

    } else {
        dataChunk.text = process.get.call(item);
        dataChunk.label = process.ui.label;
    }
    dataChunk.set = function (content) { return this.process.set.call(this.reference, content) };
    //alert(Object.data(dataChunk));
    return dataChunk;
}

function getItemAlias(name, item) {
    // if((name=="" || typeof item.name == "undefined")&&item.constructor.name == "TextFrame"){
    //     return "TextFrame";
    // }
    var aliases = require("editor2/aliases.json");
    if (aliases.hasOwnProperty(name)) {
        return aliases[name];
    } else {
        return null
    }
}

module.exports = Editor;

