function get() {
    var data = this.contents.replace(/BRUTTO\/|BRUTTO/gi, "").replace("od ", "/").replace("\r", " ").replace(/ $/m, "").toLowerCase();
    return data;
}

function set(content) {
    var calculated;
    var cena = [content.split(" ")].flatten();
    var netto, brutto, jednostka = null;
    switch (cena.length) {
        case 3:
            netto = cena[0];
            brutto = cena[1];
            jednostka = cena[2];
            break;
        case 2:
            if (_isUnit(cena[1]) == true) {
                netto = cena[0];
                brutto = cena[0].replace("/", "");
                jednostka = cena[1];
            } else {
                netto = cena[0];
                brutto = cena[1];
            }
            break;
        case 1:
            if (_isUnit(cena[0]) == true) {
                netto = "0,00";
                brutto = "0,00";
                jednostka = cena[0];
            } else {
                netto = cena[0];
                brutto = cena[0].replace("/", "");
            }
            break;
        default:
            netto = "0,00";
            brutto = "0,00";
            break
    }

    calculated = [netto.replace("/", "od ").replace(".", ","),"\r",brutto.replace(".", ",")," ",["BRUTTO", jednostka].nonEmpty().join("/").toUpperCase()].join("")

    if(calculated != this.contents){
        this.contents = calculated;
        _format(this);
        this.recompose();
    }

    if (this.contents == calculated) {
        return true
    } else {
        return false
    }
}

var ui = new Object.EMPTY("UI Component - cenaReklama");
ui.label = "Cena(r)"
ui.type = "singleline"
///////////////////////////////
module.exports.get = get;
module.exports.set = set;
module.exports.ui = ui;
///////////////////////////////
function _isUnit(arg) {
    return "kg ml szt op tb l g ".includes(arg.toLowerCase());
}

function _format(frame) {
    frame.lines.everyItem().pointSize = 6.5;
    frame.lines[0].pointSize = 21;
    if (frame.words[0].contents == "od") {
        frame.words[0].pointSize = 14;
        frame.characters[2].pointSize = 14;
    }
    frame.characters.everyItem().appliedFont.name = "Lato   Black";
    frame.characters.everyItem().fillColor = "C=4 M=99 Y=85 K=0";
}

