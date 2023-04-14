//loadorder:0
Array.prototype.map = function (callback, thisArg) {
  if (!typeof callback == "function") { throw new Error("TypeError - Callback is not a function!") };
  var thisArg = this || thisArg;

  var retVal = [];
  for (var a = 0; a < this.length; a++) {
    retVal[a] = this[a];
  };

  for (var i = 0; i < retVal.length; i++) {
    retVal[i] = callback(retVal[i], i, thisArg);
  }
  return retVal;
};

Array.prototype.forEach = function (callback, thisArg) {
  if (!typeof callback == "function") { throw new Error("TypeError - Callback is not a function!") };
  var _thisArg = this || thisArg;
  for (var i = 0; i < _thisArg.length; i++) {
    _thisArg[i] = callback(_thisArg[i], i, thisArg);
  };
  return _thisArg;
};

Array.prototype.includes = function (value) {
  for (var i = 0; i < this.length; i++) {
    if (this[i] == value) {
      return true;
    }
  }
  return false;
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

Array.prototype.indexOf = function (element) {
  for (var i = 0; i < this.length; i++) {
    if (this[i] === element) {
      return i;
    };
  };
  return -1;
};


var basepath = "A:\\modules"

function cb(e,i,t){
  var name = e.name.split(".")[0];
  var path = e.path;
  var folders = ["/resources", "/resources/config", "/resources/ui"];
  var files = ["/resources/methods.jsx", "/resources/config/config.txt"];
  var returnpath = path + "/" + name;
  Folder(returnpath).create();

  for(var f = 0; f<folders.length; f++ ){
    var b = new Folder(returnpath  + "/" + folders[f]);
    b.create();
  };

  for(var f = 0; f<files.length; f++ ){
    var b = new File(returnpath + "/" + files[f]);
    b.open("w");
    b.close();
  };

  return returnpath;
};

var ff = Folder(basepath);
var modules = ff.getFiles("*.jsx");
var paths = modules.map(cb);
$.bp();