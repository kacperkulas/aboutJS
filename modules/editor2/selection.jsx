//Nie mylić z modułem selection! To narzędzie jest wyłącznie dla potrzeb modułu editor!

//add listeners
if(app.eventListeners.itemByName("editorselection").isValid == false){
    var listener = app.addEventListener(Event.AFTER_SELECTION_CHANGED, update);
    listener.name = "editorselection"
}

module.exports.toString = function () {
    return "Selection Utilities"
}

module.exports.valueOf = function () {
    return exports.main
}

function update() {
    module.exports.main = [app.selection].flatten();
    module.exports.pageitems = exports.main.map(function (e) { return e.pageItems.everyItem().getElements() });
    module.exports.allpageitems = exports.main.get("allPageItems") || module.exports.pageitems;
    module.exports.all = exports.main.get("allPageItems").flatten().nonEmpty().unique();
    module.exports.contents = exports.main.map(function (e) { return getContents(e) });

    module.exports.rectangles = module.exports.allpageitems.whose(function (e, i, t) { e instanceof Rectangle });
    module.exports.textframes = module.exports.allpageitems.whose(function (e, i, t) { e instanceof TextFrame });
    module.exports.graphics = module.exports.allpageitems.whose(function (e, i, t) { e instanceof (Graphic || Image) });
}

module.exports.main = [app.selection].flatten();
module.exports.pageitems = exports.main.map(function (e) { return e.pageItems.everyItem().getElements() });
module.exports.allpageitems = exports.main.get("allPageItems") || module.exports.pageitems;
module.exports.all = exports.main.get("allPageItems").flatten().nonEmpty().unique();
module.exports.contents = exports.main.map(function (e) { return getContents(e) });

module.exports.rectangles = module.exports.allpageitems.whose(function (e, i, t) { e instanceof Rectangle });
module.exports.textframes = module.exports.allpageitems.whose(function (e, i, t) { e instanceof TextFrame });
module.exports.graphics = module.exports.allpageitems.whose(function (e, i, t) { e instanceof (Graphic || Image) });

function getContents(item) {
    var contents;
    if (item instanceof (Graphic || Image)) {
        contents = item.itemLink.linkResourceURI
    } else if (item instanceof TextFrame) {
        if (item.contents.indexOf("\uFEFF") != -1 && Object.prototype.hasOwnProperty.call(item, "allPageItems") == true && item.allPageItems.length > 0) {
            contents = [item.parentStory.contents, item.allPageItems.map(function (e) { return getContents(e) })].flatten().join(" ");
        } else {
            contents = item.parentStory.contents
        }
    }
    return contents.replace(/\x03/gmi, "");
}
