
aboutJS.require("polyfills");

module.exports.tempIndex = 0;

/**
 * @typedef ECDCenowka
 * @classdesc - Instancja obiektu cenówki ECD.
 * @returns {ECDCenowka}
 */
function ECDCenowka() {
    
    this.netto = String.EMPTY;
    this.brutto = String.EMPTY;
    this.od = String.EMPTY;
    this.jednostka = String.EMPTY;

    this.producent = String.EMPTY;
    this.nazwa = String.EMPTY;
    this.dopisek = String.EMPTY;
    this.uwagi = String.EMPTY;
    this.reklama = String.EMPTY;
    this.pageitemRef = undefined;
};

ECDCenowka.prototype.__proto__ = null;
ECDCenowka.prototype.toString = function () { return "[aboutJS ECDCenowka]" };
ECDCenowka.prototype.constructor = ECDCenowka;

ECDCenowka.prototype.construct = function () {
    //var scriptLibrary = app.libraries.itemByName(project.config.resources.scriptLibrary) //TODO zmotać config
    var scriptLibrary = app.libraries.itemByName("aboutJS_eurocash_pageItems.indl");
    //if (!(scriptLibrary.isValid)) { scriptLibrary = app.libraries.add(aboutJS.require.resolve(__root+"/projects/eurocash/resources/libraries/aboutJS_eurocash_pageItems.indl")) };
    var _asset = scriptLibrary.assets.itemByName(this.constructor.name); //TODO upewnić się że w libie wszystko gra! (edit: nie gra).
    var pageItem = _asset.placeAsset(app.activeDocument)[0];
    pageItem.textFrames.itemByName("ramkaOpis").contents = [this.producent, this.nazwa, this.dopisek].join("\n");
    pageItem.textFrames.itemByName("ramkaCena").contents = [this.od, this.netto, "\n", this.brutto, " ", "brutto", this.jednostka].join("");
    pageItem.textFrames.itemByName("ramkaUwagi").contents = this.uwagi;

    this.pageitemRef = pageItem;
    return pageItem;
};

ECDCenowka.prototype.store = function(){
    if(typeof this.pageitemRef === "undefined"){return;}
    var _doc = app.activeDocument;
    var _lib, _libfile, _libname;
    _libname = _doc.name.split(".")[0]+"_cenowki.indl";
    _libfile = File(_doc.filePath).parent.fullName+"/"+_libname;
    _lib = app.libraries.itemByName(_libname);
    if(!(_lib.isValid)){
        _lib = app.libraries.add(_libfile);
    };

    var _assetName;
    if(this.reklama === String.EMPTY){
        _assetName = this.producent+"-"+this.nazwa.split(" ")[0]+"_"+this.setIndex;
    }
    else{

        _assetName = this.reklama+"_"+this.setIndex;
    };

    _lib.store(this.pageitemRef, {name:_assetName});
    return true;
}

/**
 * Nadaje wartości właściwościom obiektu cenówki. Funkcja oparta jest na wszystkich wariacjach obróbki danych z zestawienia. Obsługuje warianty z/bez: ukrytych kolumn, kolumny ze stroną/numerem modułu.
 * @summary Obsługuje następujące długości wiersza z danymi: 14,13,11,9,8,6.
 * @param {string[] | string} data - pojedynczy rząd danych z zestawienia. Dane muszą zawierać wartości z kolumn: UWAGI DOPISEK NAZWA PRODUCENT NETTO BRUTTO.
 * @returns  {ECDCenowka | ECDReklama | undefined }
 * @throws {TypeError} - jeśli nie może wpasować modelu danych do wewnętrznej logiki.
 */
ECDCenowka.prototype.fromDataSet = function (data) {
    var _data, _netto, _brutto, _producent, _nazwa, _dopisek, _reklama, _uwagi, _od, _za;
    try {
        if (data.constructor.name == "String") {
            _data = data.replace(/\t+$/g, "").replace(/\t/g, String.EMPTY+"\t").split("\t");
            $.writeln(_data.toSource())
        };
        if (_data.constructor.name == "Array") {
            $.writeln(_data.length)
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

           // if (_values.unique().length <= 3 && _values[3] != "") { var separator = new ECDReklama(); separator.type = _values[3].split(" ")[0]; separator.producent = _values[3].split(" ")[1]; return separator };

            _uwagi = _values[0];
            _dopisek = _values[1];
            _nazwa = _values[2];
            _producent = _values[3];
            _netto = _values[4].replace(".", ",");
            _brutto = _values[5].replace(".", ",");
            //logics:
            if (_uwagi.indexOf("/kg") != -1) {
                _za = "/kg"
            };
            if (_netto.search(/[od ]/gi) != -1) {
                _netto = _netto.replace(/[od ]/gi, "");
                _od = "od \x03";
            };
            if (_dopisek == "" || typeof _dopisek === "undefined") {
                _dopisek = _nazwa.match(/\d+ [kgml]+$/gm);
                _nazwa = _nazwa.replace(_dopisek, "");
            }
            if (_dopisek.search(/\]/gi) != -1) {
                _nazwa = _dopisek.replace(/\]/gi, "");
                _dopisek = "różne rodzaje";
            };
            this.netto = _netto;
            this.brutto = _brutto;
            if (typeof _za !== "undefined") { this.jednostka = _za; } else { this.jednostka = String.EMPTY }
            if (typeof _od !== "undefined") { this.od = _od } else { this.od = String.EMPTY };
            this.producent = _producent;
            this.nazwa = _nazwa;
            this.dopisek = _dopisek;
            this.uwagi = _uwagi;
            this.setIndex = module.exports.tempIndex;
            module.exports.tempIndex += 1;
            return this;
        };
    } catch (err) {
        aboutJS.log([err], ["in: ECDCenowka.prototype.fromDataSet().", "data stack:"], [data]);
        throw err;
    } finally {
        return undefined;
    }
};

ECDCenowka.prototype.toLibrary = function (library) {
    try {
        if (library.constructor.name == "String") {
            var _isFileSystemPath = File(library).exists;
            var _isOpen = app.libraries.itemByName(library).isValid;
            if ((!_isOpen) && (_isFileSystemPath)) {
                library = app.libraries.add(library);
            } else if (!_isFileSystemPath && library == app.activeDocument.name) {
                var _libname = app.activeDocument.fullName.replace(/\..{4}$/gi, "_cenowki.indl");
                library = app.libraries.add(_libname);
            } else {
                throw new Error("FileError: Podana biblioteka nie istnieje.")
            };
        }
        if (typeof library === "undefined" && File(app.activeDocument.fullName.replace(/\..{4}$/gi, "_cenowki.indl")).exists == false) {
            var _libname = app.activeDocument.fullName.replace(/\..{4}$/gi, "_cenowki.indl");
            library = app.libraries.add(_libname);
        }
        if (!(library.isValid)) {
            throw new Error("ReferenceError: Biblioteka jest niewłaściwa.")
        }
        var _assetName;
        if (this.reklama == "" || typeof this.reklama == "undefined") {
            _assetName = this.producent + "_" + this.setIndex;
        } else {
            _assetName = this.reklama + "_" + this.setIndex;
        };

        var _asset = this.construct();
        var _libAsset = _asset.store(library, { name: _assetName });
        return _libAsset.index;
    } catch (err) {
        aboutJS.log([err], ["in: ECDCenowka.prototype.toLibrary(). arguments:"], [library])
    } finally {
        return false
    }
}

ECDCenowka.prototype.create = function (data, from) {
    var _data, _netto, _brutto, _producent, _nazwa, _dopisek, _reklama, _uwagi, _od, _za;
    switch (from) {
        case "string":
            _data = data.split("\n");
            _netto = _data[0].replace(".", ",");
            if (_netto.indexOf(" ") != -1) {
                _od = _netto.split(" ");
                _netto = _od.pop();
                _od = _od.toLocaleLowerCase();
            };
            _brutto = _data[1].replace(".", ",");
            if (_brutto.indexOf("/") != -1) {
                _brutto = _brutto.split("/");
                _za = _brutto.pop().toLocaleLowerCase();
                if (_za == "") { _za = "kg" };
            }
            _producent = _data[2].toLocaleUpperCase();
            _nazwa = _data[3].toLocaleLowerCase();
            if (_nazwa.substr(-1) == "]") {
                _dopisek = "różne rodzaje"
                _nazwa = _nazwa.replace("]", "");
            }
            else {
                _dopisek = _nazwa.match(/\d+ [kgml]+$/gm);
                _nazwa = _nazwa.replace(_dopisek, "");
            }
            break;
        case "dataset":
            var _data = data.replace(/\t+$/g, "").split("\t");

            // switch (_data.length) {

            // }
    }
};

module.exports.ECDCenowka = ECDCenowka;

module.exports.testing = function(){
    $.global.row = "	9		251452	0,5 l	WÓDKA 40 %	Extra Żytnia/Lecą Żurawie				Od 23,49	28,89		Volumes:lublin:_EUROCASH:EUROCASH FOTO:251452.tif    ";
    $.global.cenowka = module.exports.ECDCenowka;
    $.global.test = new $.global.cenowka;
};