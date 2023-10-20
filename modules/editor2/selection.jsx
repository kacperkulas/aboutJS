

function () {
    this.main = [app.selection].flatten();
    this.pageitems = this.main.map(function (e) { return e.pageItems.everyItem().getElements() });
    this.allpageitems = this.main.get("allPageItems") || this.pageitems;
    this.all = this.main.get("allPageItems").flatten().nonEmpty().unique();
    this.contents = this.main.map(function (e) { return getContents(e) });
    this.rectangles = this.allpageitems.whose(function (e, i, t) { e instanceof Rectangle });
    this.textframes = this.allpageitems.whose(function (e, i, t) { e instanceof TextFrame });
    this.graphics = this.allpageitems.whose(function (e, i, t) { e instanceof (Graphic || Image) });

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
        return contents.replace(RegExp("\x03", "gmi"), "");
    }
}

module.exports = selection;
var appListener = app.eventListeners.itemByName("editorselection");
if (appListener.isValid == true) {
    appListener.remove();
}
var listener = app.addEventListener(Event.AFTER_SELECTION_CHANGED, update);
listener.name = "editorselection"