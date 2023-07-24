var item = aboutJS.utils.emptyObject("Cena Reklama(stare)");
item.label = "Cena(R)";
item.control = "singleline"
item.inputModifier = displayCena;
item.outputModifier = formatCena;
item.identifier = identify;
item.contentSetter = setter;


function identify(item){
    if(
        item instanceof TextFrame &&
        item.lines[1].pointSize == 6.5 &&
        item.lines.firstItem().contents.indexOf("\x03") == -1 &&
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

function setter(item, content){
    var odFlag = content[0];
    var bruttoNapis = (Boolean(content[3])==false) ? "BRUTTO" : "BRUTTO/"+content[3].toUpperCase();
    item.contents = item.contents.replace("od ", "");
    item.paragraphs[1].contents = content[2].replace(".", ",")+ " " + bruttoNapis;
    item.paragraphs[0].contents = content[1].replace(".", ",")+"\r";
    if(odFlag){
        item.insertionPoints.firstItem().pointSize = 14;
        item.insertionPoints.firstItem().contents = "od ";
    }

    item.textFramePreferences.autoSizingReferencePoint = AutoSizingReferenceEnum.BOTTOM_LEFT_POINT;
    item.textFramePreferences.autoSizingType = AutoSizingTypeEnum.WIDTH_ONLY;
}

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

    var result = [Boolean(od), netto, brutto, unit];


    return result
};

function displayCena(string) {
    var _string = string.replace("\r", " ").replace(/ brutto\/| brutto/mi, "").replace("od ", "/").replace("\x03", "");
    return _string;
};

module.exports = item;

TextFrame.prototype.pag