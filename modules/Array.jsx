
Array.prototype.map = function map(callback, thisArg){
    if (!typeof callback == "function"){throw new Error("TypeError - Callback is not a function!")};
    var thisArg = this || thisArg;

    var retVal = [];
    for(var a = 0; a < this.length; a++){
      retVal[a] = this[a];      
    };

    for(var i = 0; i < retVal.length; i++){
        retVal[i] = callback(retVal[i], i, thisArg);
      }
      return retVal;
    };                

Array.prototype.forEach = function forEach(callback, thisArg){
  if (!typeof callback == "function"){throw new Error("TypeError - Callback is not a function!")};
  var _thisArg = this || thisArg;
  for(var i = 0; i < _thisArg.length; i++){
    _thisArg[i] = callback(_thisArg[i], i, thisArg);      
  };
  return _thisArg;
};                

Array.prototype.includes = function _includes(value){
  for(var i = 0; i < this.length; i++){
    if(this[i] == value){
      return true;
    }
  }
  return false;
};

Array.prototype.unique = function _unique(){
  var self = this;
  var result = new Array();
  for(var i = 0; i < self.length; i++){
    var present = false;
    for(var a = 0; a < result.length; a++){
      if(self[i] === result[a]){
        present = true;
        break;
      };
    }
    if(present){
      continue;
    }
    result.push(self[i]);
  }
  return result;
};

Array.prototype.indexOf = function _indexOf(element){
  var self = this;
  for(var i = 0; i < this.length; i++){
      if(this[i] === element){
          return i;
      };
  };
  return -1;
};
