var item = aboutJS.utils.emptyObject("Opis Reklama");
item.label = "Uwagi";
item.control = "singleline"
item.inputModifier = null;
item.outputModifier = null;
item.identifier = identify;
item.library = "aboutJS_eurocash_pageItems.indl";
item.asset = "ECDCenowka";
item.place = "";

module.exports = item;

function identify(item){
    var a,b,c;
    (item.nonprinting==true)?a=true:a=false;
    (item.parent.name.toLowerCase().indexOf("cenowka")!=-1)?b=true:b=false;
    return a&&b;
}