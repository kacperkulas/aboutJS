var item = aboutJS.utils.emptyObject("Opis Moduł");
item.label = "Opis(M)";
item.control = "multiline"
item.inputModifier = input;
item.outputModifier = output;
item.identifier = identify;
item.contentGetter = getter;
item.contentSetter = setter;

function identify(item){
    if(
        item.paragraphs.length == 3 &&
        item.name.toLowerCase().indexOf("opis")!=-1
    ){
        return true
    }else{
        return false
    }
}

function input(string){
    return string.replace(/\x03/gmi, "").replace(", różne rodzaje", "]").toLowerCase();
}

function output(string){
    var array = string.replace("]", ", różne rodzaje").lines();
    return [array[0].toTitleCase(), "\r\x03", array[1].toUpperCase(), "\r\x03\x03", array[2].toLowerCase()].join("");
}

function getter(item){
    return input(item.contents);
};

function setter(item, content){
    var _state1 = item.contents.toUnicode();
    item.contents = content;
    var _state2 = item.contents.toUnicode();
    if(_state1==_state2){
        return false
    }else{
        return true
    }
}

module.exports = item;