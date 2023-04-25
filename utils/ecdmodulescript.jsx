
"C:\\Users\\Kulas\\Documents\\skrypty\\AboutAd.jsx"

Array.prototype.forEach = function (callback, thisArg) {
    if (!typeof callback == "function") { throw new Error("TypeError - Callback is not a function!") };
    var _thisArg = this || thisArg;
    for (var i = 0; i < _thisArg.length; i++) {
        var cbValue = callback(_thisArg[i], i, thisArg);
        if (cbValue == undefined){
            continue
        }
        _thisArg[i] = cbValue; 
    };
    return _thisArg;
};

Array.prototype.map = function (callback, thisArg) {
    if (!typeof callback == "function") { throw new Error("TypeError - Callback is not a function!") };
    var thisArg = this || thisArg;

    var retVal = [];
    for (var a = 0; a < this.length; a++) {
        retVal[a] = thisArg[a];
    };

    for (var i = 0; i < retVal.length; i++) {
        retVal[i] = callback(retVal[i], i, thisArg);
    }
    return retVal;
};

Array.prototype.unique = function () {
    var result = new Array();
    for (var i = 0; i < this.length; i++) {
      var present = false;
      for (var a = 0; a < result.length; a++) {
        if (this[i] === result[a]) {
          present = true;
          break;
        };
      }
      if (present) {
        continue;
      }
      result.push(self[i]);
    }
    return result;
  };

function ECDModul() {
    this.pageNumber = NaN;
    this.moduleIndex = NaN;
    this.layoutType = "";
    this.adnotations = "";
    this.products = [];
    this.inddSpecifier = "";
};
ECDModul.prototype = {};
ECDModul.prototype.__proto__ = null;
ECDModul.prototype.constructor = ECDModul;
ECDModul.prototype.valueOf = function () {
    return "Modul"
};
ECDModul.prototype.toString = function () {
    return "[object ECDModul]"
};

function ECDProduct(){
    this.description = "";
    this.foto = "";
    this.fotoPath = "";
    this.parentModule = "";
    this.parentPage = "";
    this.description - "";
    this.name = "";
    this.brand = "";
    this.nettoPrice = "";
    this.bruttoPrice = "";
    this.priceText = "";
};

ECDProduct.prototype = {};
ECDProduct.prototype.__proto__ = null;
ECDProduct.prototype.constructor = ECDProduct;
ECDProduct.prototype.valueOf = function(){
    return "Produkt";
};
ECDProduct.prototype.toString = function(){
    return "[object ECDProduct]";
}


function generateDataArray(input, params) {

    function foto(index) {
        if (index == undefined) {
            return 
        }
        return "file:/Volumes/lublin/_EUROCASH/EUROCASH%20FOTO/" + index.toString() + ".tif";
    }

    var _input = input;

    var dataArray = _input.split("\n")

    var cPg, cMd;
    function normalizeNumbers(element, index){
        if(index == 0){
            cPg = element[0];
            cMd = element[1];
        };
        if(element[0] == undefined || element[0] == "undefined" || element[0] == ""){
            element[0] = cPg;
        };
        if(element[1] == undefined || element[1] == "undefined" || element[1] == ""){
            element[1] = cMd;
        };
        if(element[0] == cPg + 1){
            cPg = cPg+1;
        };
        if(element[1] == cMd + 1){
            cMd = cMd+1;
        };
    

    return
    };

    function sanitizeCB(element, index, thisArg) {
        var row = element.split("\t");
        normalizeNumbers(row, index);
        return row;
    };

    dataArray.forEach(sanitizeCB);

    var toPush = [];
    var currentModule;
    function generateModules(element, index, thisArg) {
        if(element.unique().length < 3){
            return undefined
        };
        
        var prod = new ECDProduct();
        prod.parentPage = element[0];
        prod.parentModule = element[1];
        prod.foto = element[3];
        prod.fotoPath = foto(prod.foto);
        prod.description = element[4];
        prod.name = element[5];
        prod.brand = element[6];
        prod.nettoPrice = element[10];
        prod.bruttoPrice = element[11];
    };

    var moduleArray = [];

    var currenobj
    function mergeCallback(element, index, thisArg){
        
    return
    };

    return moduleArray;
}

var data;

var file = File.openDialog();
file.open("r");
data = file.read();
file.close();

var readyData = generateDataArray(data);
$.bp();
var savePath = File.saveDialog("Zapis CSV", "Comma-Separated Values:*.csv");
var saveFile = File(savePath.fullName);
saveFile.encoding = "UTF16LE";
saveFile.open("w");
saveFile.write(readyData.toString());
saveFile.close();

