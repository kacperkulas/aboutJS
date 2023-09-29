var item = aboutJS.utils.emptyObject("Piktogram Limit Zakupowy");
item.label = "Limit"
item.control = "singleline";
item.inputModifier = null;
item.outputModifier = null;
item.identifier = identify;
item.contentGetter = getter;
item.contentSetter = setter;

var characterScaleLimit = 85;
var spacesScaleLimit = 60;

function identify(item){
    if(
        item instanceof Group &&
        item.name == "piktogramLimitZakupowy" &&
        item.pageItems.itemByName("content").isValid == true
    ){
        return true
    }else{
        return false
    }
};

function getter(item){
    return (item.pageItems.itemByName("content").parentStory.contents == "null") ? "" : item.pageItems.itemByName("content").parentStory.contents;
};

function setter(item, content){
    var check1 = getter(item);
    _rescaleCharacters(item.pageItems.itemByName("content"), 0);
    item.pageItems.itemByName("content").contents = (typeof content == "undefined") ? "" : content;
    _fitByScaling(item.pageItems.itemByName("content"));
    var check2 = getter(item);
    if(check1==check2){
        return false
    }else{
        return true
    }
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