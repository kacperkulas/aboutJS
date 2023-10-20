module.exports.get = function(){
    var frames, netto, brutto, unit;
    frames = this.allPageItems;
    netto = this.contents.replace("\x03", ",").replace("\uFFFC", "").replace(/\ /gmi, "");
    brutto = frames[0].contents.replace("\x03", ",").replace("\uFFFC", "").replace(/\ /gmi, "");
    unit = frames[1].contents.replace(/brutto/i, "").replace("/", "").toLowerCase();

    return [netto, brutto, unit].join(" ").replace(/ $/gmi, "");
};

module.exports.set = function(input){

}

module.exports.ui = new Object.EMPTY("ui");
module.exports.ui.label = "Cena(m)"
module.exports.ui.type = "singleline";

function hasAnchoredOd(item){
    var od = (item.contents.match(/\uFFFC/gi).length == 2 && item.characters[0].contents == "\uFFFC") ? true : false;
    return od
}

function unitString(unit){
    if(unit == undefined){
        return "BRUTTO"
    }else{
        return "BRUTTO/"+unit;
    }
};

