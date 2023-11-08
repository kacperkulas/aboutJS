var uiDefaults = require.local("ui2/defaults.jsx");

module.exports.get = function () {
    var zapchajdziury, nasze, zewnetrzne;
    zapchajdziury = app.libraries.itemByName("aboutJS_eurocash_pageItems.indl").assets.everyItem().getElements().whose(function (e) { return e.name.substring(0, 2) == "r_" });
    if(app.documents[0].saved){
        nasze = app.documents[0].filePath.getFiles().whose(function (e) { return e.fullName.includes("nasze") })[0].getFiles();
        zewnetrzne = app.documents[0].filePath.getFiles().whose(function (e) { return e.fullName.includes("zew") })[0].getFiles();
    }else{
        nasze = "ZAPISZ GAZETĘ!";
        zewnetrzne = "";
    };

    var displayList = ["Wstaw opis", "Wstaw z użyciem Findera", "-", zapchajdziury.get("name"), "-", nasze.get("name"), "-", zewnetrzne.get("name")];
    return displayList.flatten();
};

module.exports.set = function (content) {

};

module.exports.ui = new Object.EMPTY("UIComponent data");
module.exports.ui.type = "custom"
module.exports.ui.constructor = function (data) {


    var ramkaReklamaUI = this.add("group", undefined, { name: "ramkaReklamaUI" });
    ramkaReklamaUI.orientation = "column";
    ramkaReklamaUI.alignChildren = ["left", "top"];
    ramkaReklamaUI.spacing = 10;
    ramkaReklamaUI.margins = 0;

    var ddlgroup = ramkaReklamaUI.add("group", undefined, { name: "group1" });
    ddlgroup.orientation = "row";
    ddlgroup.alignChildren = ["left", "center"];
    ddlgroup.spacing = 10;
    ddlgroup.margins = 0;

    var reklamaLabel = ddlgroup.add("statictext", undefined, undefined, { name: "reklamaLabel" });
    reklamaLabel.text = "Reklama";
    reklamaLabel.preferredSize.width = uiDefaults.labelWidth;
    reklamaLabel.preferredSize.height = uiDefaults.lineHeight;

    var reklamaDDL_array = data;
    var reklamaDDL = ddlgroup.add("dropdownlist", undefined, undefined, { name: "reklamaDDL", items: reklamaDDL_array });
    reklamaDDL.selection = 0;
    reklamaDDL.preferredSize.width = uiDefaults.controlWidth;
    reklamaDDL.preferredSize.height = uiDefaults.lineHeight;

    var descgroup = ramkaReklamaUI.add("group", undefined, { name: "group2" });
    descgroup.orientation = "row";
    descgroup.alignChildren = ["left", "center"];
    descgroup.spacing = 10;
    descgroup.margins = 0;

    var desclabel = descgroup.add("statictext", undefined, undefined, { name: "statictext1" });
    desclabel.text = "[Opis]";
    desclabel.preferredSize.width = uiDefaults.labelWidth;
    desclabel.preferredSize.height = uiDefaults.lineHeight;

    var description = descgroup.add('edittext {properties: {name: "edittext1"}}');
    description.text = "";
    description.preferredSize.width = uiDefaults.controlWidth;
    description.preferredSize.height = uiDefaults.lineHeight;

}
//////////////////////////////////////


