strategy.name = "Cena Reklama";
strategy.ui.controls = "singleline";
strategy.ui.lines = 1;
strategy.ui.label = "Cena";
strategy.ui.help = '(/)[netto] [brutto] (jednostka)\
/ - cena od (opcjonalnie)\
netto brutto - ceny oddzielone spacją\
jednostka - dopisek do "brutto/[?]" (opcjonalnie)\
\
Przykład: "/3.20 op." : od 3,20 \u00B6 3,20 BRUTTO/OP.\
Separatory: netto/brutto = SPACJA, całe/dziesiętne = (. lub ,)\
Wartość domyślna: "0,00"';

strategy.ui.defaultContent = "0,00";

strategy.conditions[0] = 'pageitem instanceof TextFrame;';
strategy.conditions[1] = 'pageitem.contents.match(/\,/gm).length == 2;';
strategy.conditions[2] = 'pageitem.contents.toLowerCase().indexOf("brutto")!=-1;';


strategy.contentGetter = function () {
    var od, cena, jednostka;
    if (_isOd.call(this) == true) {
        od = "/"
    } else {
        od = "";
    }
    cena = this.contents.match(/\d+\,\d+/gm).join(" ").replace(".", ",");
    jednostka = this.contents.match(/\w+$/gi)[0];
    if (jednostka.toLowerCase() == "brutto") {
        jednostka = "";
    };

    return od + cena + " " + jednostka;
};

strategy.contentSetter = function (content) {
    var brutto, netto, napis = "brutto";
    var addOd = false, removeOd = false;
    var wInd = 0;

    if ((_isOd.call(this) == false) && (content.charAt(0) == "/")) {
        addOd = true;
    }

    if((_isOd.call(this)==true) && (content.charAt(0)!="/")){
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
        case array.length == 3:
            netto = array[0];
            brutto = array[1];
            napis += ("/" + array[2]);
            break
        case (array.length == 2) && (_isCena(array[0])==true) && (_isCena(array[1])==true):
            netto = array[0];
            brutto = array[1];
            break
        case (array.length == 2) && (_isCena(array[0])==true) && (_isUnit(array[1])==true):
            netto = array[0];
            brutto = netto;
            napis += ("/" + array[1]);
            break
        case (array.length == 1) && (_isCena(array[0])==true):
            netto = array[0];
            brutto = netto;
            break
        case (array.length == 1) && (_isUnit(array[0])==true):
            napis += ("/" + array[0]);
            break
        case (array.length == 1) && (array[0]=="/"):
            if(_isOd.call(this) == true){
                removeOd = true;
            }else{
                addOd = true;
            }
            break
    }

    if (_isOd.call(this) == true) {
        wInd = 1;
    };
    this.words[wInd].contents = (typeof netto == "undefined") ? this.words[wInd].contents : netto;
    this.words[wInd + 1].contents = (typeof brutto == "undefined") ? this.words[wInd].contents : brutto;;
    this.words[wInd + 2].contents = (napis == "brutto/") ? "brutto" : napis;

   if(addOd==true){
    _addOd.call(this);
   };

   if(removeOd==true){
    _removeOd.call(this)
   };

    return true
};



function _isNested() {
    if ((this.contents.indexOf("\x03") != -1) && (this.contents.indexOf("\n") != -1)) {
        return true
    } else {
        return false
    }
}

function _isRegular() {
    if ((this.contents.indexOf("\x03") == -1) && (this.contents.indexOf("\r") != -1)) {
        return true
    } else {
        return false
    }
}

function _isOd() {
    if (this.contents.indexOf("od") != -1) {
        return true
    } else {
        return false
    }
};


function _isUnit(string) {
    var units = "kg,g,ml,l,tb,szt,";
    return !!(units.match(RegExp(string, "i")));
};

function _isCena(string) {
    var test = Number(string.replace(",", "."));
    return !!(test);
};

function isCenaOd(string) {
    if (string.indexOf("/") != -1) {
        if (isCena(string.replace("/", ""))) {
            return true;
        }
    }
    return false;
};

function _addOd(){
    if(_isOd.call(this)==true){return};
    if(_isRegular.call(this)==true){
        this.insertionPoints.firstItem().pointSize = 14;
        this.insertionPoints.firstItem().contents = "od ";
        this.recompose();
    };

    if(_isNested.call(this)==true){
        this.insertionPoints.firstItem().contents = "od ";
        this.recompose();
    }
};

function _removeOd(){
   if(_isOd.call(this)==true){
    this.words.firstItem().remove();
    this.paragraphs[0].characters[0].remove();
   }
}
