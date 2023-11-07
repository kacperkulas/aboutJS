module.exports.get = function(){
    var unit = this.allPageItems[0].contents.replace(/zł\/szt.|zł\//gmi, "").toLowerCase();
    var cena = this.contents.replace("\uFFFC", "");
    var output = [cena, unit].join(" ").replace(/\ $/gmi, "");
    return output;
};

module.exports.set = function(content){
    if(content.includes(" ")){
        var cnt = content.split(" ");
        var cena = cnt[0];
        var unit = unitString(cnt[1]);
    }else{
        var cena = content;
        var unit = unitString();
    }
    if(this.characters.firstItem().contents == "\uFFFC"){
        this.insertionPoints[0].contents = cena.replace(".", ",");
    }else{
        setFrameContent.call(this, cena.replace(".", ","));
    }
    this.allPageItems[0].contents = unit.toUpperCase();
};

module.exports.ui = new Object.EMPTY("UIComponent data");
module.exports.ui.label = "Cena"
module.exports.ui.type = "singleline"
//////////////////////////////////////

function setFrameContent(content){
    var chars = this.characters.everyItem().contents;
    var lastAnchor = chars.lastIndexOf("\uFFFC");
    var firstAnchor = 0;
    this.characters.itemByRange(firstAnchor, lastAnchor-1).remove();
    this.insertionPoints[firstAnchor].contents = content;
}

function unitString(unit) {
    if (unit == undefined) {
        return "ZŁ/SZT."
    } else {
        return "ZŁ/" + unit;
    }
};
