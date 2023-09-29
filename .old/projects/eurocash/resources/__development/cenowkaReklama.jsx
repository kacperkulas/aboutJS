aboutJS.require("polyfills");

var module = {};
module.exports = {};
module.exports.tempIndex = 0;
module.exports.separator = "`"
module.exports.replacements = {
    "]": "\nróżne rodzaje",
    "  ": "\n"
};
module.exports.styles = {
    opisReklama: {

    }
}

module.exports.parseDataRow = function (dataRow) {

    var _strData = dataRow.replace(/\t+$/g, "").split("\t")
    //jeśli bez numeru strony
    if (_strData.length = 13) {

    };

}

module.exports.editCena = function (data) {
    var strArrayData = data.replace(/,/g, "\x03").split(" ");
    var strNetto = strArrayData[0];
    var strBrutto = strArrayData[1];

    return
};

module.exports.editOpis = function (data) {
    var _d = data;
    var strData = function () { for (r in module.exports.replacements) { if (module.exports.replacements[r].constructor.name === "String") { _d = _d.replace(new RegExp(r, "gm"), module.exports.replacements[r]) } } return _d }();
    var arrData = strData.split("\n");
    if (arrData.length == 2) {
        var regex = /\d+ [kgml]+$/gm
        var dopisek = arrData[1].match(regex);
        arrData[1] = arrData[1].replace(regex, "");
        arrData.push(dopisek);
    };
    arrData[0] = arrData[0].toLocaleUpperCase();
    return arrData.join("\n");

}
function ECDReklama() {
    this.producent = "";
    this.filename = "";
    this.maker = "";
    this.cenowki = [];
    this.strona = NaN;
    this.type = "";
    this.status = "";
}

ECDReklama.Status = {
    REZERWACJA: "REZERWACJA",
    BRAK_DANYCH: "BRAK DANYCH",
    NIEZNANY: "???"
};
ECDReklama.Status.__proto__ = null;
ECDReklama.Status.toString = function () { return "ECDReklama Enumeratory Statusu" };
ECDReklama.Type = {
    T1: "1 STR.",
    T1_2: "1/2",
    T1_4: "1/4",
    T_OST: "OST. STR."
};
ECDReklama.Type.__proto__ = null;
ECDReklama.Type.toString = function () { return "ECDReklama Enumeratory Rozmiaru" };

ECDReklama.prototype.__proto__ = null;
ECDReklama.prototype.toString = function () { return "[aboutJS ECDReklama]" };
ECDReklama.prototype.valueOf = function () { return [this.type, this.producent, this.maker].join("_") }








var sampledata = "nestle`gówno w puszce 350 g]"

$.bp();

/**
 * @example OPENOFFICE CALC - WHAT YOU SEE IS WHAT YOU GET!!! vs EXCEL - WHAT YOU GET IS NOT WHAT YOU EXPECT :D
 * W calcu kopiowanie całego wiersza nie kopiuje ukrytych kolumn + z pustych wartości wycina tabulatory
 * W excelu kopiuje z ukrytymi kolumnami
 */
// ORYGINALNY NAGŁÓWEK [l=14]
// 0        1           2       3       4       5       6           7   8       9       10      11      12  13
// STRONA	MODUL NR	UWAGI	FOTO	DOPISEK	NAZWA	PRODUCENT	JM	OP ZB	RABAT	NETTO	BRUTTO	VAT	@FOTO

// NAGŁÓWEK BEZ NRU STRONY [l=13]
// 0        1       2       3       4        5          6   7       8       9       10      11  12
// MODUL NR	UWAGI	FOTO	DOPISEK	NAZWA	PRODUCENT	JM	OP ZB	RABAT	NETTO	BRUTTO	VAT	@FOTO

// NAGŁÓWEK Z NUMEREM STRONY, BEZ UKRYTYCH KOLUMN [l=10]
// 0        1           2       3       4       5       6           7       8       9     
// STRONA	MODUL NR	UWAGI	FOTO	DOPISEK	NAZWA	PRODUCENT	NETTO	BRUTTO	@FOTO

// NAGŁÓWEK BEZ NRU STRONY I UKRYTYCH KOLUMN [l=9]
// 0         1       2       3       4       5           6      7        8
// MODUL NR	UWAGI	FOTO	DOPISEK	NAZWA	PRODUCENT	NETTO	BRUTTO	@FOTO

// NAGŁÓWEK Z SAMYCH DANYCH DO REKLAM [l=8]
// 0         1       2       3       4           5       6      7
// UWAGI	FOTO	DOPISEK	NAZWA	PRODUCENT	NETTO	BRUTTO	@FOTO

// NAGŁÓWEK Z SAMYCH DANYCH DO CENOWEK[l=6]
// 0         1       2       3          4        5
// UWAGI	DOPISEK	NAZWA	PRODUCENT	NETTO	BRUTTO

//case 14: [2,4,5,6,10,11]
//case 13: [1,3,4,5,9,10]
//case 11: [2,4,5,6,8,9]
//case 9: [1,3,4,5,6,7]
//case 8: [0,2,3,4,5,6]
//case 6: [0,1,2,3,4,5]


"	97		161486		flaki kuchnia kachny w rosole 500 g	KUCHNIA KACHNY				6.39	6.39		Volumes:lublin:_EUROCASH:EUROCASH FOTO:161486.tif																																																																																																																																																																																																																																																																																																																																																																																																																																																																																																																																																																																																																																																																																																																																																																																																																																																																																																																																																																																																																																																		"