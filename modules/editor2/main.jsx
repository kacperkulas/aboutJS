//var selection = require("selection");
var UIComponent = require("ui2").UIComponent;

function Editor() {

};

Editor.run = function () {

    Editor.ui = new UIComponent();
    var queuedItems = getSelectionEditables();
    if (queuedItems.length > 0) {
        queuedItems.forEach(function (item) {
            Editor.ui.add(item.type, item.label, item.text, item.parent);
        });
        var results = Editor.ui.show();
        queuedItems.forEach(function (item, itemindex) {
            var setter = function () { item.set(results[itemindex]) };
            app.doScript(setter, ScriptLanguage.JAVASCRIPT, undefined, UndoModes.ENTIRE_SCRIPT, "Edytowanie obiektu (aboutJS)");
        });
        return;
    } else {
        aboutJS.beep();
        return;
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
            selection.push(processPageItem(parent, parentGroup));
        } else {
            var apgi = [processPageItem(parent, parentGroup), parent.allPageItems.map(function (pageitem) {
                return processPageItem(pageitem, parentGroup);
            })];
            selection.push(apgi);
        }
    });
    return selection.flatten().nonEmpty().unique();
}

function nameOf(item) {
    return ((!!(item.name) == true) ? item.name : item.constructor.name) + "[" + item.id + "]";
}

function processPageItem(item, parent) {
    var dataChunk = new Object.EMPTY("Editor QueuedItem: " + item);
    var process, qName;
    var alias = getItemAlias(item.name);

    if(alias == null){
        qName = item.name;
    }else{
        qName = alias;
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
    dataChunk.label = process.ui.label;
    dataChunk.text = process.get.call(item);
    dataChunk.type = process.ui.type;
    dataChunk.set = function (content) { return this.process.set.call(this.reference, content) };
    //alert(Object.data(dataChunk));
    return dataChunk;
}

function getItemAlias(name) {
    var aliases = require("editor2/aliases.json");
    if (aliases.hasOwnProperty(name)) {
        return aliases[name];
    } else {
        return null
    }
}

module.exports = Editor;

