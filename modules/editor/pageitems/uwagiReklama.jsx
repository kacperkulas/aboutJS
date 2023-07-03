var item = aboutJS.utils.emptyObject("Uwagi Reklama");
item.label = "Uwagi";
item.control = "singleline"
item.inputModifier = null;
item.outputModifier = null;
item.identifier = identify;
item.library = "aboutJS_eurocash_pageItems.indl";
item.asset = "ECDCenowka";
item.place = "";


function identify(item){
    return (item.nonprinting==true && item.appliedObjectStyle.name=="ECDCenowka_obj_ramkaUwagi")
}
module.exports = item;