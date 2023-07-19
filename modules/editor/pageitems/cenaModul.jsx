var item = aboutJS.utils.emptyObject("Cena Moduł");
item.label = "Cena(M)";
item.control = "singleline"
item.inputModifier = null;
item.outputModifier = output;
item.identifier = identify;
item.contentGetter = getter;
item.contentSetter = setter;

var library = "aboutJS_eurocash_pageItems.indl";

function identify(item) {
    if (
        item.name.indexOf("cena") != -1 &&
        (item.allPageItems.length == 2 || item.allPageItems.length == 3) &&
        item.contents.indexOf("\uFFFC") != -1
    ) {
        return true
    } else {
        return false
    }
}

function input(string) {

};

function output(string) {
    var napis = "brutto";
    var od = (string.charAt(0) == "/") ? true : false;
    var array = string.split(" ");
    if (array.length == 1) {
        var netto = array[0].replace("/", "").replace(/\,|\./, "\x03");
        var brutto = netto
    } else {
        var netto = array[0].replace("/", "").replace(/\,|\./, "\x03");
        if (_isUnit(array[1])) {
            var brutto = netto;
            napis += "/" + array[1];
        } else {
            brutto = array[1].replace(/\,|\./, "\x03");
            if (array.length == 3 && _isUnit(array[2])) {
                napis += "/" + array[2]
            }
        }
    }

    return [od, netto, brutto, napis]
};

function getter(item) {
    var netto, brutto, jednostka, napis;
    if (_isCenaOd(item) == true) {
        if (item.allPageItems.length > 2) {
            netto = "/" + item.contents.replace(/\uFFFC/gmi, "").replace("\x03", ",");
        } else {
            netto = "/" + item.contents.replace("\x03od\r", "").replace("\x03", ",").replace(/\uFFFC/gmi, "");
        }
    } else {
        netto = item.contents.replace(/\uFFFC/gmi, "").replace("\x03", ",");
    }

    if (item.allPageItems[0].name.indexOf("od") != -1) {
        brutto = item.allPageItems[1].contents.replace("\uFFFC", "").replace("\x03", ",");
        jednostka = item.allPageItems[2].contents.replace(/brutto/i, "").replace("/", "");
    } else {
        brutto = item.allPageItems[0].contents.replace("\uFFFC", "").replace("\x03", ",");
        jednostka = item.allPageItems[1].contents.replace(/brutto/i, "").replace("/", "");
    }

    var _str = [netto, brutto, jednostka].nonEmpty().join(" ");
    return _str;
};

function setter(item, content) {
    if(content == getter(item)){
        return
    }
    try {
        if (content[0] == false) {
            _removeOd(item);
        }

        if (_isCenaOd(item) && content[0] == true) {
            if (item.allPageItems.length > 2) {
                item.allPageItems[2].contents = content[3];
                _setFrameContents(item.allPageItems[1], content[2]);
                _setFrameContents(item, content[1]);
            } else {
                item.allPageItems[1].contents = content[3];
                _setFrameContents(item.allPageItems[0], content[2]);
                _setFrameContents(item, content[1]);
            }
        } else {
            item.allPageItems[1].contents = content[3];
            _setFrameContents(item.allPageItems[0], content[2]);
            _setFrameContents(item, content[1]);
        }
        if (content[0] == true) {
            _insertOd(item);
        }
        return true
    } catch (error) {
        $.writeln(a.require("debug").getErrorLine(error));
        return false
    }
};

function _insertAnchoredOd(item) {
    var asset = app.libraries.itemByName(library).assets.itemByName("ECDCenaOd");
    var placed = asset.placeAsset(item.insertionPoints.firstItem());
    if (placed.length != 0) {
        return true
    } else {
        return false
    }
}

function _insertWordOd(item) {
    var _check1 = item.contents;
    var point = item.insertionPoints.firstItem();
    //point.pointSize = 14;
    point.contents = "\x03od\r";
    _check2 = item.contents;
    if (_check1 != _check2) {
        return true
    } else {
        return false
    }
};

function _insertOd(item) {
    if (_isCenaOd(item)) {
        return
    }
    switch (item.insertionPoints.firstItem().pointSize) {
        case 60:
            return _insertWordOd(item);
        default:
            return _insertAnchoredOd(item);
    }
}

function _removeOd(item) {
    if (item.contents.toLowerCase().indexOf("od") != -1) {
        item.paragraphs.firstItem().remove();
        return true;
    } else if (item.pageItems.itemByName("odAnchored").isValid) {
        item.pageItems.itemByName("odAnchored").remove();
        return true
    } else {
        return false
    }
}

function _isCenaOd(item) {
    if (
        item.contents.toLowerCase().indexOf("od") != -1 ||
        item.pageItems.itemByName("odAnchored").isValid
    ) {
        return true
    } else {
        return false
    }
}

function _isUnit(string) {
    if ("g kg ml l szt. op.".indexOf(string.toLowerCase()) != -1) {
        return true
    } else {
        return false
    }
}

function _isCena(string) {
    if (string == "0,00") {
        return true
    } else {
        return !!Number(string.replace(",", "."));
    }
}

function _setFrameContents(frame, content) {
    frame.characters.itemByRange(_getOdAnchorIndex(frame), _getNextFrameAnchorIndex(frame) - 1).remove();
    var insertionPoints = frame.insertionPoints.everyItem().getElements();
    insertionPoints[insertionPoints.length-2].contents = content;
}

function _getNextFrameAnchorIndex(item) {
    return item.contents.lastIndexOf("\uFFFC");
};

function _getOdAnchorIndex(item){
    return (_isCenaOd(item)) ? ((item.allPageItems.length > 2) ? item.contents.indexOf("\uFFFC") : item.contents.indexOf("\x03od\r")+4): 0;
};

function _getFirstFrameInsertionPoint(item){
    return (_isCenaOd(item)) ? ((item.allPageItems.length > 2) ? item.insertionPoints[4] : item.insertionPoints[1]) : item.insertionPoints[0]
}

module.exports = item;