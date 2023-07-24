var item = aboutJS.utils.emptyObject("Cena Reklama(zagniezdzone)");
item.label = "Cena(R)";
item.control = "singleline"
item.inputModifier = displayCena;
item.outputModifier = formatCena;
item.identifier = identify;


function identify(item){
    if(
        item instanceof TextFrame &&
        item.lines[1].pointSize == 6.5 &&
        item.lines.firstItem().contents.indexOf("\x03") != -1 &&
        item.allPageItems.length == 0
    ){
        return true
    }else{
        return false
    }
}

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
    var _string = string.replace("\n", " ").replace(/ brutto\/| brutto/gmi, "").replace("od \x03", "/").replace("\x03", "");
    return _string;
};

module.exports = item;