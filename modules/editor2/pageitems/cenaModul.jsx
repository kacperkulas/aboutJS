module.exports.get = function () {
    var frames, netto, brutto, unit;
    frames = this.allPageItems;
    netto = this.contents.replace("\x03", ",").replace("\uFFFC", "").replace(/\ /gmi, "");
    brutto = ((hasAnchoredOd.call(this) == true) ? frames[1] : frames[0]).contents.replace("\x03", ",").replace("\uFFFC", "").replace(/\ /gmi, "");
    unit = ((hasAnchoredOd.call(this) == true) ? frames[2] : frames[1]).contents.replace(/brutto/i, "").replace("/", "").toLowerCase();

    return [((hasOd.call(this) == true) ? "/" : "") + netto.replace("od", "").replace("\r", ""), brutto, unit].join(" ").replace(/ $/gmi, "");
};

module.exports.set = function (input) {
    var isOd = (input.indexOf("/")==-1) ? false : true;
    var netto, brutto, unit;
    var array = input.split(" ");
    switch(array.length){
        case 1:
            netto = array[0];
            brutto = netto.replace("/", "");
            unit = unitString();
            break;
        case 2:
            if(isUnit(array[1])){
                netto = array[0];
                brutto = netto.replace("/", "");
                unit = unitString(array[1]);
            }else{
                netto = array[0];
                brutto = array[1];
                unit = unitString();
            }
            break;
        case 3:
            netto = array[0];
            brutto = array[1];
            unit = unitString(array[2]);
            break;
    }

    netto = netto.replace("/", "");
    var nettoFrame, bruttoFrame, unitFrame;
    nettoFrame = this;
    bruttoFrame = ((hasAnchoredOd.call(this) == true) ? this.allPageItems[1] : this.allPageItems[0]);
    unitFrame = (hasAnchoredOd.call(this) == true) ? this.allPageItems[2] : this.allPageItems[1]
    setFrameContent.call(nettoFrame, netto.replace(/\,|\./gmi, "\x03"));
    setFrameContent.call(bruttoFrame, brutto.replace(/\,|\./gmi, "\x03"));
    unitFrame.contents = unit;
    if(isOd){
        insertAnchoredOd.call(nettoFrame);
    }else{
        removeAnchoredOd.call(nettoFrame);
    }

}

module.exports.ui = new Object.EMPTY("ui");
module.exports.ui.label = "Cena(m)"
module.exports.ui.type = "singleline";

function hasAnchoredOd() {
    var od = (this.contents.match(/\uFFFC/gi).length == 2 && this.characters[0].contents == "\uFFFC") ? true : false;
    return od
}

function hasTextOd() {
    var od = (this.contents.match(/od /gmi) != null) ? true : false;
    return od
};

function hasOd() {
    return hasAnchoredOd.call(this) || hasTextOd.call(this)
}

function insertAnchoredOd(insertionPoint) {
    insertionPoint = insertionPoint || this.insertionPoints[0];
    var odAsset = app.libraries.itemByName("aboutJS_eurocash_pageItems.indl").assets.itemByName("odAnchored");
    if (!hasAnchoredOd.call(this)) {
        odAsset.placeAsset(insertionPoint);
    };
}

function removeAnchoredOd(){
    if(hasAnchoredOd.call(this)){
        this.characters.firstItem().remove();
    }
}

function setFrameContent(content){
    var chars = this.characters.everyItem().contents;
    var lastAnchor = chars.lastIndexOf("\uFFFC");
    var firstAnchor = ((hasAnchoredOd.call(this)==true) ? 1 : 0);
    this.characters.itemByRange(firstAnchor, lastAnchor-1).remove();
    this.insertionPoints[firstAnchor].contents = content;
}

function unitString(unit) {
    if (unit == undefined) {
        return "BRUTTO"
    } else {
        return "BRUTTO/" + unit;
    }
};

function isUnit(arg) {
    return "kg ml szt op tb l g ".includes(arg.toLowerCase());
}

