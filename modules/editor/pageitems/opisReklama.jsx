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

function set(item, content){
    var nline = Array.prototype.lastItem.call(item.paragraphs[0].contents);
    content.lines().forEach(function(e,i){
        var curr = item.paragraphs[i].contents;
        var repl = curr.substring(curr.length-1);
        item.paragraphs[i].contents = item.paragraphs[i].contents.replace(repl, e)
    });
}

function identify(item){
    var a,b,c,d;
    if(
    typeof item.contents != undefined &&
    item.contents != null &&
    item.constructor.name=="TextFrame"&&
    item.paragraphs.length<=4&&
    item.nonprinting == false){
        return true
    }else{
        return false
    }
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