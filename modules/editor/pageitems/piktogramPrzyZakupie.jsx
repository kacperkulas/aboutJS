var item = new Object.EMPTY("Piktogram Przy Zakupie");
item.label = "Warunek\nCena"
item.control ="multiline";
item.inputModifier = input;
item.outputModifier = output;
item.identifier = identify;
item.contentGetter = getter;
item.contentSetter = setter;

var characterScaleLimit = 85;
var spacesScaleLimit = 60;

function identify(item){
    if(
        item instanceof Group &&
        item.name == "piktogramPZ" 
    ){
        return true
    }else{
        return false
    }
};

function input(content){
    var warunek = content[0].toLowerCase().replace("przy zakupie ", "").replace("min. ", "/");
    var jednostka = content[2].toLowerCase().replace("zł/", "").replace("szt.", "");
    var cena = content[1]
    return [warunek, cena+" "+jednostka].join("\r");
}

function output(content){
    var data = content.lines();
    var warunek = "przy zakupie "+data[0].replace("/", "min. ");
    var cena = data[1].split(" ");

    var jednostka = (cena.length>1) ? "zł/" + cena.pop() : "zł/szt.";
    cena = (cena.length>1) ? cena[0] : cena;

    return [warunek.toUpperCase(), cena, jednostka.toUpperCase()];
}

function getter(item){
  var w = item.pageItems.itemByName("warunek");
  var c = item.pageItems.itemByName("cena");
  var j = c.pageItems.itemByName("jednostka");
  //$.writeln(w)
  return [w.contents, c.contents, j.contents]
};

function setter(item, content){
    item.pageItems.itemByName("warunek").contents = content[0];
    item.pageItems.itemByName("cena").pageItems.itemByName("jednostka").contents = content[2];
    require("editor").utils.tools.insertBetweenAnchors(item.pageItems.itemByName("cena"), content[1])
}

function _rescaleSpaces(item, scale){
    if(scale == 0){
        scale = 100;
    }else{
        scale = scale;
    }
    var spaces = item.characters.everyItem().getElements().whose({contents: " "});
    spaces.forEach(function(e){
        return e.horizontalScale = scale;
    })
}

function _rescaleCharacters(item, scale){
    if(scale == 0){
        scale = 100;
    }else{
        scale = scale;
    }
    var chars = item.characters.everyItem().getElements();
    chars.forEach(function(e){
        return e.horizontalScale = scale;
    })
}

function _fitByScaling(item){
    if(item.overflows==false){
        return
    };
    
    var currentScale = 100;
    while(item.overflows || currentScale >= characterScaleLimit){
        _rescaleCharacters(item, currentScale);
        currentScale-=5;
    }
    if(item.overflows && currentScale <= characterScaleLimit){
        currentScale=100;
        while(item.overflows || currentScale > spacesScaleLimit){
            _rescaleSpaces(item, currentScale);
            currentScale-=5;
        }
    }
    if(item.overflows == false){
        return true
    }else{
        _rescaleCharacters(item, 0);
        return false
    }
}

module.exports = item;