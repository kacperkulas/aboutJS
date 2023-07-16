var item = aboutJS.utils.emptyObject("Piktogram Przy Zakupie");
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
        item.name == "piktogramPrzyZakupie" &&
        item.pageItems.itemByName("warunek").isValid == true &&
        item.pageItems.itemByName("jednostka").isValid == true &&
        item.pageItems.itemByName("cena").isValid == true
    ){
        return true
    }else{
        return false
    }
};

function input(content){
    var warunek = content[0].toLowerCase().replace("przy zakupie", "");
    var jednostka = content[2].toLowerCase().replace("zł", "").replace("/", "");
    var cena = content[1].toLowerCase().slice(0, content[1].indexOf("\uFFFC")-1) + (jednostka == "") ? "" : " " + jednostka;
    return [warunek, cena].join("\r");
}

function output(content){
    var array = content.lines();
    var warunek = "przy zakupie " + array[0].replace("/", "min.").toUpperCase();
    var jednostka = "cena netto/" + array[1].split(" ").pop();
    if(jednostka == "cena netto/"){jednostka = jednostka.replace("/", "").toUpperCase()}else{jednostka = jednostka.toUpperCase()};
    var cena = array[1].split(" ").shift();
    return [warunek, jednostka, cena];
}

function getter(item){
  var w = item.allPageItems.whose({name: "warunek"})[0];
  var c = item.allPageItems.whose({name: "cena"})[0]
  var j = c.allPageItems[0];
  $.writeln(w)
  return input([w.contents, c.contents, j.contents])
};

function setter(item, content){
    item.pageItems.itemByName("warunek").contents = content[0];
    item.pageItems.itemByName("cena").pageItems.itemByName("jednostka").contents = content[2];
    aboutJS.require("editor").utils.tools.insertBetweenAnchors(item.pageItems.itemByName("cena"), content[1])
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