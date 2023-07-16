function historyAddEditionRecord(pageitem, previousValue, currentValue) {
    var message = [getDate(), getUser(), getPage(pageitem, pageitem.constructor.name, removeInterpunction(previousValue), removeInterpunction(currentValue))].join("\t");
    var file = historyGetFile();
    file.open("a");
    var state = file.write(message + "\n");
    file.close();
    return state;
};

function historyGetFile() {
    var path = File(app.documents[0].fullName).parent.fullName;
    var name = app.documents[0].name.split(".")[0] + "_history.txt"
    var historyFile = File(path + "/" + name);
    if (historyFile.exists) {
        return historyFile
    } else {
        historyFile.open("w");
        historyFile.write("DATE\tUSER\tPAGE/SPREAD\tITEM\tLAST VALUE\tCURRENT VALUE\n");
        historyFile.close();
        return historyFile;
    };
}

function getUser() {
    return aboutJS.config.user.name;
};

function removeInterpunction(string) {
    return string.replace(/\n/gm, "<n>").replace(/\r/gm, "<r>").replace(/\t/gm, "<t>");
}

function getDate() {
    var D, Y, M, d, h, m, s, ms;
    D = new Date();
    Y = D.getFullYear();
    M = D.getMonth() + 1;
    d = D.getDate();
    h = D.getHours();
    m = D.getMinutes();
    s = D.getSeconds();
    ms = D.getMilliseconds();
    (s < 10) ? s = "0" + s.toString() : s = s;
    var result = [Y, M, d].join("/") + ", " + [h, m, s].join(":") + "." + ms.toString();
    return result
};

function getPage(pageitem) {
    if (!!pageitem.parentPage.documentOffset == false) {
        return pageitem.parent.index + 1;
    } else {
        return pageitem.parentPage.documentOffset + 1
    }
}

module.exports.historyWrite = historyAddEditionRecord;

function _loadPageItemModules() {
    var pageitems = Folder(__root + "/modules/editor/pageitems").getFiles();
    var pageItemData = aboutJS.utils.emptyObject("PageItem Strategies");
    pageitems.forEach(function (e, i, t) {
        if (e.constructor.name == "Folder") { return }
        var filename = e.name;
        var id = filename.split(".")[0];
        pageItemData[id] = aboutJS.require("editor/pageitems/" + filename);
    })

    return pageItemData;
}

function _unloadModules(){
    var count = 0;
    for(var id in aboutJS.modules){
        if(id.indexOf("editor/pageitems")!=-1){
            aboutJS.modules[id].unload();
            count+=1;
        }else{
            continue
        }
    }
    return $.writeln("Unloaded ", count, " PageItem strategies.")
}

function _getStrategy(obj) {
    var pageItemData = _loadPageItemModules();
    var strategy = undefined;
    for (var p in pageItemData) {
        if (p == "toString") {
            continue
        }
        try {
            if (pageItemData[p].identifier(obj) == true) {
                strategy = pageItemData[p];
            } else {
                continue
            }
        }
        catch (err) {

            //continue
        }
    }
    if (strategy == undefined) {
        strategy = pageItemData["none"];
    }
    return strategy;
};

function _createUIDataCallback(pageitem, strategy) {
    if (strategy == _getStrategy(null)) {
        return null
    }
    var content = _executeGetter(pageitem, strategy);
    var modifiedContent = _applyInputModifier(content, strategy);
    return {
        label: strategy.label,
        type: strategy.control,
        content: modifiedContent,
        panelName: (pageitem.name || pageitem.constructor.name)
    }
}

function _composeUIData(selection) {

    var UIData = aboutJS.require("ui").UIData;
    var selected = [selection].flatten();
    var uiElements = selected.map(function (e) {
        var strategy = _getStrategy(e);
        $.writeln(strategy); //DEBUG

        if (typeof strategy == "undefined") {
            return null
        } else {
            return _createUIDataCallback(e, strategy);
        }
    }).flatten()//.nonEmpty();
    //$.writeln(uiElements); //DEBUG

    uiElements.get = function (key) {
        var ret = this.map(function (e) { if (!!e[key] == true) { return e[key] } else { return null } });
        return ret;
    }

    if (uiElements.length == 0) { return }
    var concatenatedName = (uiElements.get("panelName").join("").length > 42) ? uiElements.get("label").nonEmpty().length + " PageItems" : uiElements.get("panelName").nonEmpty();

    return new UIData(uiElements.get("type"), uiElements.get("label"), uiElements.get("content"), concatenatedName, "PageItem Editor");

}
function _applyOutputModifier(content, strategy) {
    if (typeof strategy == "undefined" || strategy == null) {
        return null;
    }
    if (!!strategy.outputModifier == false) {
        return content
    } else {
        return strategy.outputModifier(content);
    }
};

function _applyInputModifier(content, strategy) {
    if (typeof strategy == "undefined") {
        return null;
    }
    if (!!strategy.inputModifier == false) {
        return content
    } else {
        return strategy.inputModifier(content);
    }
};

function _getItemType(item){
    return item.constructor.name;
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

function _executeGetter(item, strategy) {
    if (!!strategy.contentGetter == false) {
        return _getContent(item);
    } else {
        return strategy.contentGetter(item);
    }
}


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

function _executeSetter(item, content, strategy) {
    if (typeof strategy == "undefined" && content == null) {
        return;
    }
    if (!!strategy.contentSetter == false) {
        return _setContent(item, content);
    } else {
        return strategy.contentSetter(item, content);
    }
}
function _showUI(selected) {
    var UI = aboutJS.require("ui").UI;
    var uiDataObject = _composeUIData(selected);
    UI.setup(uiDataObject);
    UI.create();
    var output = UI.run();
    UI.destroy();
    return output;
}

function _setFrameContents(frame, content) {
    var point = _determineInsertionPoint(frame);
    if(!!point==true){
        return point.contents = content;
    }else{
        return false
    }
}

function _determineInsertionPoint(frame){
    var anchors = frame.characters.everyItem().getElements().whose({contents: "\uFFFC"});
    switch(anchors.length){
        case 0:
            frame.characters.everyItem().remove();
            return frame.characters[0];
        case 1:
            if(anchors[0].index == 0){
                return frame.insertionPoints[0];
            }else if(anchors[0].index == frame.characters.length-1){
                frame.characters.itemByRange(0, frame.characters.length-2).remove();
                return frame.insertionPoints[0];
            }
        case 2:
            frame.characters.itemByRange(anchors[0].index+1, anchors[1].index-1).remove();
            return frame.insertionPoints[1];
        default:
            return null;
    }
}

var _tools = aboutJS.utils.emptyObject("PageItem Edition Tools");
_tools.insertBetweenAnchors = function(item, content){
    return _setFrameContents(item, content)
};


module.exports.unloadStrategies = _unloadModules;
module.exports.getStrategy = _getStrategy;
module.exports.getUIData = _composeUIData;
module.exports.getUIOutput = _applyOutputModifier;
module.exports.getUIInput = _applyInputModifier;
module.exports.getContent = _executeGetter;
module.exports.setContent = _executeSetter;
module.exports.showUI = _showUI;
module.exports.tools = _tools;