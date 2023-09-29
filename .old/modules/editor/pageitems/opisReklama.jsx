var item = aboutJS.utils.emptyObject("Opis Reklama");
item.label = "Opis(R)";
item.control = "multiline"
item.inputModifier = null;
item.outputModifier = formatOpis;
item.identifier = identify;
item.library = "aboutJS_eurocash_pageItems.indl";
item.asset = "ECDCenowka";
item.place = "";
item.contentSetter = set;

function identify(item){
   
    if(
        item instanceof TextFrame &&
        item.insertionPoints.firstItem().pointSize == 7 &&
        item.lines.count() >= 2
    ){
        return true
    }else{
        return false
    }
}

function set(pageitem, content) {
    var lines = content.lines();
    var newLines = _newLines(pageitem);
    if(newLines == null){
        newLines = ["\n"];
    }
    var styles = _getStyles(pageitem);
    var newContent = lines.map(function(e,i){
        var newlinechar = (i >= newLines.length) ? newLines.lastItem() : newLines[i];
        return e + newlinechar;
    });
    pageitem.contents = newContent.join("").replace(/\uFEFF/gm, "").replace(/\n$/, "");
    pageitem.recompose();
    pageitem.lines.everyItem().getElements().forEach(function(e,i){
        if(styles[i].name != "[None]" && e.contents!=""){
            var linestyle = (i >= styles.length) ? styles.lastItem() : styles[i];
            e.applyCharacterStyle(linestyle)
            return
        }else{
            return
        }
    })
    return true
};

function _newLines(pageitem) {
    return pageitem.contents.match(/\r|\n/gm);
};

function _getStyles(pageitem){
    var styles = pageitem.lines.everyItem().appliedCharacterStyle;
    return styles;
}

function placeOpis(contents){
    var asset = app.libraries.itemByName(item.library).assets.itemByName(item.asset);
    if(asset.isValid == false){
        return alert("Brak biblioteki")
    }
}

function formatOpis(string) {
    var _string = string.replace("\r", "\n").replace("\n]", "\n\u0072\u00f3\u017c\u006e\u0065\u0020\u0072\u006f\u0064\u007a\u0061\u006a\u0065").replace("]", "\n\u0072\u00f3\u017c\u006e\u0065\u0020\u0072\u006f\u0064\u007a\u0061\u006a\u0065");
    var result = _string.split("\n");
    if (result.length < 3) {
        var gramatura = result[1].match(/\d+ .+$/);
        result[1] = result[1].replace(gramatura, "");
        result.push(gramatura);
    }
    return result.join("\n");
}

module.exports = item;