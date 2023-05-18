script.name = "Wybierz dane z wiersza zestawienia";
script.run = function fromDataSetRow(){
    aboutJS.require("polyfills");

    var deez = script.parameters[0];
    var dataRow = script.parameters[1];

    if(typeof dataRow === "undefined"){
        dataRow = deez.data.row;
    };

    var _data = dataRow.replace(/\t+$/g, "").split("\t");

    switch (_data.length) {
        case 14: _indexes = [2, 4, 5, 6, 10, 11]
            break;
        case 13: _indexes = [1, 3, 4, 5, 9, 10]
            break;
        case 10: _indexes = [2, 4, 5, 6, 7, 8]
            break;
        case 9: _indexes = [1, 3, 4, 5, 6, 7]
            break;
        case 8: _indexes = [0, 2, 3, 4, 5, 6]
            break;
        case 6: _indexes = [0, 1, 2, 3, 4, 5]
            break;
        default:
            throw new Error("TypeError: Nieodpowiednie dane do utworzenia obiektu cenówki.");
    }
    var _values = _indexes.map(function (e, i, t) {
        return _data[e];
    });

    deez.data.uwagi = _values[0];
    deez.data.dopisek = _values[1];
    deez.data.nazwa = _values[2];
    deez.data.producent = _values[3];
    deez.data.netto = _values[4].replace(".", ",");
    deez.data.brutto = _values[5].replace(".", ",");
    if(deez.data.uwagi.indexOf("kg")!= -1){deez.data.jednostka="/kg"};
    if(deez.data.netto.indexOf("od")!=-1){deez.data.netto = deez.data.netto.replace(/[od ]/gi, ""); deez.data.od = "od "};
    if(deez.data.dopisek == null){deez.data.dopisek = deez.data.nazwa.match(/\d+ [kgml]+$/gm); deez.data.nazwa = deez.data.nazwa.replace(deez.data.dopisek, "")};
    if(deez.data.dopisek.indexOf("]")!=-1){deez.data.nazwa = deez.data.nazwa.replace(/\]/gi, ""); deez.data.dopisek = "różne rodzaje"}

    var cenaString = [deez.data.od, "\x03", deez.data.netto, "\n", deez.data.brutto, " brutto", deez.data.jednostka].join("");
    var opisString = [deez.data.producent, deez.data.nazwa, deez.data.dopisek].join("\n");
    var uwagiString = deez.data.uwagi;

    deez.cena<<cenaString;
    deez.opis<<opisString;
    deez.uwagi<<uwagiString;
    return true;
}
