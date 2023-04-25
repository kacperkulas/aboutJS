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

function createLibrary(){
    var adPath = app.activeDocument.path;
    var adName = app.activeDocument.name;
    var currentSeparator = undefined;

    function isSeparator(e){
        if (e[2] == e[3] == e[5] == e[10] == e[11] == undefined){
            return true
        };
        return false
    }

    function isMeaningful(e){
        if(e[4] == e[5] == e[6] == e[10] == e[11] == undefined){
            return false;
        }
        return true;
    }

    
    function getSeparator(){
        return currentSeparator;
    };
    
    function setSeparator(val){
        currentSeparator = val;
        return;
    };
    
    function getRecords(e){
        return {
            dopisek : e[4].replace("]", "różne rodzaje"),
            nazwa : e[5].toLowercase(),
            producent : e[6],
            netto : e[10].replace(".", ","),
            brutto : e[11].replace(".", ","),
            reklama : getSeparator()
        };
    }

    function genCB(e,i,t){
        var isSep = isSeparator(e);
        var isOk = isMeaningful(e);

        if(isSep){
            setSeparator(e[6]);
            return undefined
        };

        if(!isOk){
            return undefined
        };

        return getRecords(e);
    };

    function sanCB(e,i,t){
        
    }





   
}