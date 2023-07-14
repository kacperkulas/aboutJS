var item = aboutJS.utils.emptyObject("Cena Moduł");
item.label = "Cena";
item.control = "singleline"
item.inputModifier = displayCena;
item.outputModifier = formatCena;
item.identifier = identify;
item.contentGetter = getter;
item.contentSetter = setter;

function identify(item){
    if(
        item.name.indexOf("cena")!=-1 &&
        item.allPageItems.length == 2 &&
        item.contents.indexOf("\uFFFC")!=-1
    ){
        return true
    }else{
        return false
    }
}

function input(string){
    return string.replace(/od /i, "/").replace(/brutto|brutto\//i, "");
};

function output(string){

};

function getter(item){
    var netto, brutto, napis;
    netto = item.contents.replace("\uFFFC", "").replace("\x03", ",");
    brutto = item.allPageItems[0].contents.replace("\uFFFC", "").replace("\x03", ",");
    napis = item.allPageItems[1].contents;
    var _str = [netto,brutto,napis].join(" ");


};

function setter(item, content){

};

function _insertAnchoredOd(item){

}