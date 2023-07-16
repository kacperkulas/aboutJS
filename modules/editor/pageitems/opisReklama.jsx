var item = aboutJS.utils.emptyObject("Opis Reklama");
item.label = "Opis(R)";
item.control = "multiline"
item.inputModifier = null;
item.outputModifier = formatOpis;
item.identifier = identify;
item.library = "aboutJS_eurocash_pageItems.indl";
item.asset = "ECDCenowka";
item.place = "";

function identify(item){
    var a,b,c,d;
    (item.appliedObjectStyle.name=="ECDCenowka_obj_ramkaOpis")?a=true:a=false;
    (item.constructor.name=="TextFrame")?b=true:b=false;
    (item.paragraphs.length<4)?c=true:c=false;
    (item.nonprinting == false)?d=true:d=false
    return a&&b&&c&&d;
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