

function Selection() {
    this.main = [app.selection].flatten();
    this.pageitems = this.main.map(function (e) { return e.pageItems.everyItem().getElements() });
    this.allpageitems = this.main.map(function(e){return e.allPageItems});
    this.all = this.allpageitems.nonEmpty().flatten().unique();
    this.contents = this.main.map(function (e) { return contentsOf(e) });
    this.rectangles = this.main.map(function(e){return e.rectangles.everyItem().getElements()});
    this.textframes = this.main.map(function(e){return e.textFrames.everyItem().getElements()});
    this.graphics = this.main.map(function(e){return e.allGraphics});
}

// function getContents(item) {
//     var contents = null;
//     if (item instanceof (Graphic || Image)) {
//         contents = item.itemLink.linkResourceURI
//     } else if (item instanceof TextFrame) {
//         if (item.contents.indexOf("\uFFFC") != -1 && Object.prototype.hasOwnProperty.call(item, "allPageItems") == true && item.allPageItems.length > 0) {
//             contents = [item.parentStory.contents, item.allPageItems.map(function (e) { return getContents(e) })].flatten().join(" ");
//         } else {
//             contents = item.parentStory.contents
//         }
//     }
//     return contents.replace(RegExp("\x03", "gmi"), "");
// }

//SelectionInfo.prototype = new Object.EMPTY("[object SelectionInfo]");


var appListener = app.eventListeners.itemByName("editorselection");
if (appListener.isValid == true) {
    appListener.remove();
}

var selection = new Object.EMPTY("Selection Utilities");
selection.update = Selection;
selection.listener = app.eventListeners.add(Event.AFTER_SELECTION_CHANGED, function () { return selection.update() }, false, { name: "editorselection" });
selection.update();


module.exports = selection;

function contentsOf(pageitem) {
    var contents;
    switch (true) {
        case pageitem instanceof TextFrame:
            contents = [pageitem.contents, pageitem.textFrames.everyItem().contents].flatten();
            break;
        case pageitem instanceof Character:
        case pageitem instanceof Paragraph:
        case pageitem instanceof Line:
        case pageitem instanceof Word:
            contents = pageitem.contents;
            break;
        case pageitem instanceof Graphic:
        case pageitem instanceof Image:
            contents = pageitem.itemLink.linkResourceURI;
            break;
        case pageitem instanceof Link:
            contents = pageitem.linkResourceURI;
            break;
        case pageitem instanceof Rectangle:
            if (pageitem.contentType == ContentType.GRAPHIC_TYPE) {
                contents = pageitem.allGraphics[0].itemLink.linkResourceURI;
            } else if (pageitem.contentType == ContentType.TEXT_TYPE) {
                contents = pageitem.textFrames.everyItem().contents;
            } else {
                contents = null
            }
            break;
        case pageitem instanceof Group:
            contents = (pageitem.pageItems.everyItem().getElements().map(function (item) { return contentsOf(item) })).flatten();
            break;
        default:
            contents = null;
            break;
    }
    return contents
}
