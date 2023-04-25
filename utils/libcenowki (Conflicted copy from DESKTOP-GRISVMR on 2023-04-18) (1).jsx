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

function createCenowki(){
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
            dopisek : e[4].replace("]", "\nróżne rodzaje"),
            nazwa : e[5].toLowerCase(),
            producent : e[6],
            netto : e[10].replace(".", ","),
            brutto : e[11].replace(".", ","),
            uwagi : e[2],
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
        return e.split(",");
    };

    function doShitCB(e,i,t){
        netto = e.netto;
        brutto = e.brutto;
        producent = e.producent;
        nazwa = e.nazwa;
        dopisek = e.dopisek;
        uwagi = e.uwagi;

        lib.store(pgi, {name : e.reklama + "_" + i});
        return undefined
    }

    function createLib(){
        var mainFile = File.openDialog("Główny plik gazety");
        var mainPath = mainFile.path;
        var mainName = mainFile.name.split(".")[0];
        var libFile = File(mainPath + "/" + mainName + "_cenowkiReklama.indl");
        var library = app.libraries.add(libFile);
    
        return library    
    }

    var pgi = app.activeDocument.selection[0];
    var ramkaCena = pgi.textFrames.itemByName("ramkaCena");
    var ramkaOpis = pgi.textFrames.itemByName("ramkaOpis");
    var ramkaUwagi = pgi.textFrames.itemByName("ramkaUwagi");

    var netto, brutto, producent, nazwa, dopisek, uwagi;
    ramkaCena.paragraphs[0].words[0].contents = netto;
    ramkaCena.paragraphs[1].words[0].contents = brutto;
    ramkaOpis.paragraphs[0].words[0].contents = producent;
    ramkaOpis.paragraphs[1].words[0].contents = nazwa;
    ramkaOpis.paragraphs[2].contents = dopisek;
    ramkaUwagi.contents = uwagi;

    var f = File.openDialog();
    f.open("r");
    var data = f.read();
    f.close();

    const lib = createLib();

    var dataArray = data.split("\n");
    dataArray.forEach(sanCB);
    dataArray.forEach(genCB);
    dataArray.forEach(doShitCB);

    return;
};

createCenowki();