$.bp();

// textlabel parameters[0] - label text
//  textcontrols parameter[0] - edittext text
//
//
//
//
//
//
//
//
//
//                  type        internal type   preference 
//  cena netto      text        cena            common element
//  cena brutto     text        cena            common element
//  napis brutto    check       cena            common element
//  cena od         check       cena            common element
//  producent       text        opis            separate element
//  nazwa           text        opis            separate element
//  opis            text        opis            separate element
//  
//  result:
//  text2check2, endpoints count 4
//  text, endpoints 1
//  text, endpoints 1
//  text, endpoints 1
//
//
//
//
//
//
//
//
//
//
//
//
//
//


function methodDebugger(method, args){
    var _err,_data, _this, _result;
    _data = {};
    _data.__proto__ = null;
    _data.toString = function(){return "debugger data packet"}

    function _entriesShim(object) {
        var _entrs = [];
        for (p in object) { if (Object.prototype.hasOwnProperty.call(method, p)) { _entrs.push([p, object[p]]) } };
        return _entrs;
      };

      function _errorDisassembler(err){
        var _lineIndex = err["line"];
        var _srcString = err["source"].split("\n")
        var _offendingLine = _srcString[_lineIndex];
        return _offendingLine
    }

    _data.method = _entriesShim(method);

    try{
        _result=method(args);
        _data.result = _result;
    }catch(err){
        _err = Object.entries(err)
        _data.errorEntries = _err;
        _data.errorObject = err;
        _data.offendingLine = _errorDisassembler(err);
        aboutJS.latestDebugData = _data;
        aboutJS.latestDebugData.clear = function(){delete aboutJS.latestDebugData};
        return aboutJS.latestDebugData;
    };
};

