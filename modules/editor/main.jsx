var UI = aboutJS.require("ui").UI;
var UIData = aboutJS.require("ui").UIData;
var editorUtils = aboutJS.require("editor/utils.jsx");
var selection = aboutJS.require("selection");

var currentPageItem = null;
var pageItemData = aboutJS.utils.emptyObject("PageItem Processing Data");
var currentStrategy;

function _getSelection() {
    var s = app.documents[0].selection;
    switch (s.length) {
        case 0:
            return null;
        case 1:
            return s[0];
        default:
            app.documents[0].select(s[0]);
            return s[0]
    }
};

function _getPageItem() {
    currentPageItem = _getSelection();
};

function _getItemType(pageitem) {
    return pageitem.constructor.name;
}

function _getCurrentStrategy() {
    var name = _getSelection().name.replace(/_\d+|\d+/g, "");
    if (typeof pageItemData[name] == "undefined") {
        _loadPageItemModules();
    };
    currentStrategy = pageItemData[name];
    return currentStrategy;
}

function _getContent(pageitem) {
    var type = _getItemType(pageitem);
    switch (type) {
        case "TextFrame":
            return pageitem.contents;
        case "Image":
        case "Graphic":
            return pageitem.itemLink.linkResourceURI;
        case "Rectangle":
            return pageitem.allGraphics[0].itemLink.linkResourceURI;
    }
};

function _getContents() {
    var contents = [];
    var pageitem = _getSelection();
    switch (_getItemType(pageitem)) {
        case "Group":
            pageitem.pageItems.everyItem().getElements().forEach(function (e) { contents.push(_getContent(e)) });
            break;
        default:
            contents.push(_getContent(pageitem));
            break;
    };
    return contents
};

function _modifyContents(contents) {
    var strategy = _getCurrentStrategy();
    var modified = contents.map(function (e, i, t) {
        var modifier = strategy.uiInputModifiers[i];
        if (typeof modifier == "function") {
            return modifier(e);
        } else {
            return e;
        }
    });
    return modified;
};

function _modifyOutput(output) {
    var strategy = _getCurrentStrategy();
    var modified = output.map(function (e, i, t) {
        var modifier = strategy.uiOutputModifiers[i];
        if (typeof modifier == "function") {
            return modifier(e);
        } else {
            return e;
        }
    });
    return modified;
};





function _setContent(pageitem, value) {
    var type = _getItemType(pageitem);
    switch (type) {
        case "TextFrame":
            return pageitem.contents = value;
        case "Image":
        case "Graphic":
            return pageitem.itemLink.reinitLink(value);
        case "Rectangle":
            return pageitem.allGraphics[0].itemLink.reinitLink(value);
    }
};

function _setContents(contents) {
    var pageitem = _getSelection();
    switch (_getItemType(pageitem)) {
        case "Group":
            pageitem.pageItems.everyItem().getElements().forEach(function (e, i) { _setContent(e, contents[i]) });
            break;
        default:
            _setContent(pageitem, contents);
            break;
    };
    return _getContents();
};

function _createUIDataString() {
    var strategy = _getCurrentStrategy();
    var pageitem = _getSelection();
    var labelString = "l:" + strategy.uiLabels.join("<s>");
    var typesString = "t:" + strategy.uiControls.join("<s>");
    var contentsString = "c:" + _modifyContents(_getContents(pageitem)).join("<s>");
    var nameString = "p:" + pageitem.name;
    var windowName = "w:PageItem Editor";

    var string = [labelString, typesString, contentsString, nameString, windowName].join("<e>");
    return string;
}

function _loadPageItemModules() {
    var pageitems = Folder(__root + "/modules/editor/pageitems").getFiles();
    pageitems.forEach(function (e, i, t) {
        if (e.constructor.name == "Folder") { return }
        var filename = e.name;
        var id = filename.split(".")[0];
        pageItemData[id] = aboutJS.require("editor/pageitems/" + filename);
    })

    return pageItemData;
}

function _runUI() {
    var uiString = _createUIDataString();
    UI.setup(uiString);
    UI.create();
    UI.run();
    UI.destroy();
    _setContents(_modifyOutput(UI.output));
};

function _runUI2() {
    var uiDataObj = _composeUIData();
    UI.setup(uiDataObj);
    UI.create();
    UI.run();
    UI.destroy();
    _setContents(_modifyOutput(UI.output));
};


// module.exports.ui = UI;
// module.exports.run = _runUI;
// module.exports.pageitems = pageItemData;
// module.exports.loadItems = _loadPageItemModules;
// module.exports.selection = _getSelection;

function _getSelectedObjects() {
    function apgi(tgt){
        if(tgt.allPageItems.length != 0){
            return tgt.allPageItems;
        }else{
            return [tgt];
        }
    }
    var sel = app.documents[0].selection.map(function(e){return apgi(e)});
    return sel.flatten().map(function(e){if(e.constructor.name=="Group"){return null}else{return e}}).nonEmpty()
};

function _getContainedObjects(pageitem) {
    if (typeof pageitem == "undefined") { return }
    var objects = pageitem.pageItems.everyItem().getElements();
    if (!!objects.length == true) {
        return _getContainedObjects(objects)
    } else {
        return pageitem
    }
}

function _getStrategy(obj) {
    var pageItemData = _loadPageItemModules();
    var strategy = undefined;
    for (var p in pageItemData) {
        if(p == "toString"){
            continue
        }
        try{
            if(pageItemData[p].identifier(obj)==true){
                strategy = pageItemData[p];
            }else{
                continue
            }
        }
        catch(err){
            
            //continue
        }
    }
    return strategy;
};

function _createUIDataCallback(pageitem, strategy){
    var content = _executeGetter(pageitem, strategy);
    var modifiedContent = _applyInputModifier(content, strategy);
    return{
        label: strategy.label,
        type: strategy.control,
        content: modifiedContent,
        panelName: (pageitem.name || pageitem.constructor.name)
    }
}

function _composeUIData(selection) {
    var selected = [selection].flatten();
    var uiElements = selected.map(function(e){
        var strategy = _getStrategy(e);
        $.writeln(strategy); //DEBUG
        
        if(typeof strategy == "undefined"){
            return null
        }else{
            return _createUIDataCallback(e, strategy);
        }
    }).nonEmpty();
    $.writeln(uiElements); //DEBUG
    
    uiElements.get = function(key){
        var ret = this.map(function(e){if(!!e[key]==true){return e[key]}else{return null}});
        return ret;
    }

    if(uiElements.length == 0){return}

    return new UIData(uiElements.get("type"), uiElements.get("label"), uiElements.get("content"), uiElements.get("panelName"), "PageItem Editor");

}

function _applyOutputModifier(content, strategy) {
    if (!!strategy.outputModifier == false) {
        return content
    } else {
        return strategy.outputModifier(content);
    }
};

function _applyInputModifier(content, strategy) {
    if (!!strategy.inputModifier == false) {
        return content
    } else {
        return strategy.inputModifier(content);
    }
};

function _executeGetter(item, strategy){
    if (!!strategy.contentGetter == false) {
        return _getContent(item);
    } else {
        return strategy.contentGetter(item);
    }
}

function _executeSetter(item, content, strategy){
    if (!!strategy.contentSetter == false) {
        return _setContent(item, content);
    } else {
        return strategy.contentSetter(item, content);
    }
}

function _startEditor() {
    var selected = selection.frames;
    var strategies = selected.map(function (e) {
        return _getStrategy(e);
    });
    
    var uiDataObject = _composeUIData(selected);
    // var previousContents = selected.map(function (e) {
    //     return _getContent(e);
    // });
    UI.setup(uiDataObject);
    UI.create();
    UI.run();
    UI.destroy();
    selected.forEach(function (e, i) {
        var content = _applyOutputModifier(UI.output[i], strategies[i]);
        //$.writeln(content);
        _executeSetter(e, content, strategies[i]);
        //editorUtils.historyWrite(e, previousContents[i], content);
    });
}