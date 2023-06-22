aboutJS.require("polyfills");
var Collection = aboutJS.require("collection").Collection;
var values = [];
var rx_unit = /(\d+ x + \d+ )[kgmlsztb.]+$/gmi



function isUnit(string) {
    var units = "kg,g,ml,l,tb,szt,";
    return !!(units.match(RegExp(string, "i")));
};

function isCena(string){
    var test = Number(string.replace(",", "."));
    return !!(test);
};

function isCenaOd(string){
   if(string.indexOf("/")!=-1){
    if(isCena(string.replace("/", ""))){
        return true;
    }
   }
   return false;
};



function getTextValues(pageitem) {
    var data = pageitem.textFrames.everyItem().getElements();
    var texts = data.map(function (e, i, t) {
        return e.contents;
    });
    return texts;
};

function formatCena(string) {
    var array = string.split(" ");
    var od = netto = brutto = unit = "";
    array.forEach(function(e,i,t){
        if(isCenaOd(e)){
            od = "od ";
            netto = e.replace(".", ",").replace("/", "");
        };
        if(isCena(e)){
            if(netto == ""){
                netto = e.replace(".", ",");
            }else{
                brutto = e.replace(".", ",");
            }
        };
        if(isUnit(e)){
            unit = "/"+e;
        };
    });

    if(netto == ""){
        netto = "0,00";
    };

    if(brutto == ""){
        if(netto != ""){
            brutto = netto;
        }else{
            brutto = "0,00";
        }        
    };

    var result = [od, "\x03", netto, "\n", brutto, " brutto", unit].join("")


    return result
};

function displayCena(string) {
    var _string = string.replace("\n", " ").replace(/brutto\/|brutto/gmi, "").replace("od \x03", "/").replace("\x03", "");
    return _string;
};

function formatOpis(string) {
    var _string = string.replace("\r", "\n").replace("\n]", "\nróżne rodzaje").replace("]", "\nróżne rodzaje");
    var result = _string.split("\n");
    if (result.length < 3) {
        var gramatura = result[1].match(/\d+ .+$/);
        result[1] = result[1].replace(gramatura, "");
        result.push(gramatura);
        result = result.join("\n");
    }
    return result;
}

function setTextValues(pageitem, values) {
    pageitem.textFrames.everyItem().getElements().forEach(function (e, i, t) {
        e.contents = values[i];
    })
};

var item = aboutJS.utils.emptyObject("pageitem contents");
item.frames = [
    {
        name: "ramkaCena",
        ui: 
    }
]

function run() {
    if (app.activeDocument.selection.length == 0) {
        return;
    };
    var pageitem = app.activeDocument.selection[0];
    if (pageitem.name.indexOf("ECDCenowka") == -1) {
        return;
    };

    var ui = new UI(pageitem);
    ui.show();
}
// this.dialog.show();
///3,20 4,45 /kg