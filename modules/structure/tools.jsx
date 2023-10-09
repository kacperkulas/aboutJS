function getSelectionContents(){
    var items, itemcontents = [];
    var selection = require("selection");
    items = selection.editables;

    items.forEach(function(e){
        switch(true){
            case e instanceof TextFrame:
                itemcontents.push(e.contents.toUnicode());
            break;
            case e instanceof Graphic:
                itemcontents.push(e.itemLink.linkResourceURI);
            break;
            case e instanceof Link:
                itemcontents.push(e.linkResourceURI);
            break;
            default:
            break;
        }
    })
    return itemcontents;
};

function getContents(pageitem){
    switch(true){
        case pageitem instanceof TextFrame:
        case pageitem instanceof Text:
        case pageitem instanceof Character:
        case pageitem instanceof Word:
        case pageitem instanceof Paragraph:
            return pageitem.contents;
        case pageitem instanceof Link:
            return pageitem.linkResourceURI;
        case pageitem instanceof Graphic:
        case pageitem instanceof Image:
            return pageitem.itemLink.linkResourceURI;
        default:
            return null;
    }
};

function getComponents(pageitem){
    pageitem = pageitem || app.documents[0].selection[0];
    var items = pageitem.allPageItems.map(function(e){return [e, e.allPageItems]}).flatten().unique().nonEmpty();
    return items
};

function createReferences(pageitem){
    pageitem = pageitem || app.documents[0].selection[0];
    var items = getComponents(pageitem);
    var contents = items.map(function(e){
        return getContents(e);
    });
}