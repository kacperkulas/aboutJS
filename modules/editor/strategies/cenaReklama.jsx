var _isNested = function _isNested(pageitem) {
    if ((pageitem.contents.indexOf("\x03") != -1) && (pageitem.contents.indexOf("\n") != -1)) {
        return true
    } else {
        return false
    }
}

var _isRegular = function _isRegular(pageitem) {
    if ((pageitem.contents.indexOf("\x03") == -1) && (pageitem.contents.indexOf("\r") != -1)) {
        return true
    } else {
        return false
    }
}

var _isOd = function _isOd(pageitem) {
    if (pageitem.contents.indexOf("od") != -1) {
        return true
    } else {
        return false
    }
};


var _isUnit = function _isUnit(string) {
    var units = "kg,g,ml,l,tb,szt,";
    return !!(units.match(RegExp(string, "i")));
};

var _isCena = function _isCena(string) {
    var test = Number(string.replace(",", "."));
    return !!(test);
};

var _addOd = function _addOd(pageitem){
    if(_isOd(pageitem)==true){return};
    if(_isRegular(pageitem)==true){
        pageitem.insertionPoints.firstItem().pointSize = 14;
        pageitem.insertionPoints.firstItem().contents = "od ";
        pageitem.recompose();
    };

    if(_isNested(pageitem)==true){
        pageitem.insertionPoints.firstItem().contents = "od ";
        pageitem.recompose();
    }
};

var _removeOd = function _removeOd(pageitem){
   if(_isOd(pageitem)==true){
    pageitem.words.firstItem().remove();
    pageitem.paragraphs[0].characters[0].remove();
   }
}

strategy.name = "Cena Reklama";
strategy.ui.controls = "singleline";
strategy.ui.lines = 1;
strategy.ui.label = "Cena";
// strategy.ui.help = '(/)[netto] [brutto] (jednostka)\
// / - cena od (opcjonalnie)\
// netto brutto - ceny oddzielone spacją\
// jednostka - dopisek do "brutto/[?]" (opcjonalnie)\
// \
// Przykład: "/3.20 op." : od 3,20 \u00B6 3,20 BRUTTO/OP.\
// Separatory: netto/brutto = SPACJA, całe/dziesiętne = (. lub ,)\
// Wartość domyślna: "0,00"';

strategy.ui.defaultContent = "0,00";

strategy.conditions[0] = 'pageitem instanceof TextFrame;';
strategy.conditions[1] = 'pageitem.contents.search(/\,/gm) != -1;';
strategy.conditions[2] = 'pageitem.contents.toLowerCase().indexOf("brutto")!=-1;';


strategy.contentGetter = function (pageitem) {
    var od, cena, jednostka;
    if (_isOd(pageitem) == true) {
        od = "/"
    } else {
        od = "";
    }
    cena = pageitem.contents.match(/\d+\,\d+/gm).join(" ").replace(".", ",");
    jednostka = " " + pageitem.contents.match(/\w+$/gi)[0];
    if (jednostka.toLowerCase() == " brutto") {
        jednostka = "";
    };

    return od + cena + jednostka;
};

strategy.contentSetter = function (pageitem, content) {
    var brutto, netto, napis = "brutto";
    var addOd = false, removeOd = false;
    var wInd = 0;

    if ((_isOd(pageitem) == false) && (content.charAt(0) == "/")) {
        addOd = true;
    }

    if((_isOd(pageitem)==true) && (content.charAt(0)!="/")){
        removeOd = true;
    }

    var array = content.split(" ") || [];
    if((typeof content == "undefined") || content == "null" || content == ""){
        array[0] = "0,00";
        array[1] = "0,00";
    }
    if(typeof array == "string"){
        array = [array];
    }
    array[0] = array[0].replace("/", "");

    switch(true){
        case (array.length == 3):
            netto = array[0];
            brutto = array[1];
            napis += ("/" + array[2]);
            break;
        case ((array.length == 2) && (_isCena(array[0])==true) && (_isCena(array[1])==true)):
            netto = array[0];
            brutto = array[1];
            break;
        case ((array.length == 2) && (_isCena(array[0])==true) && (_isUnit(array[1])==true)):
            netto = array[0];
            brutto = netto;
            napis += ("/" + array[1]);
            break;
        case ((array.length == 1) && (_isCena(array[0])==true)):
            netto = array[0];
            brutto = netto;
            break;
        case ((array.length == 1) && (_isUnit(array[0])==true)):
            napis += ("/" + array[0]);
            break;
        case ((array.length == 1) && (array[0]=="/")):
            if(_isOd(pageitem) == true){
                removeOd = true;
            }else{
                addOd = true;
            }
            break;
    }

    if (_isOd(pageitem) == true) {
        wInd = 1;
    };
    pageitem.words[wInd].contents = (typeof netto == "undefined") ? pageitem.words[wInd].contents : netto;
    pageitem.words[wInd + 1].contents = (typeof brutto == "undefined") ? pageitem.words[wInd].contents : brutto;;
    pageitem.words[wInd + 2].contents = (napis == "brutto/") ? "brutto" : napis;

   if(addOd==true){
    _addOd(pageitem);
   };

   if(removeOd==true){
    _removeOd(pageitem)
   };

    return true
};
