module.exports.uiLabels = [
    "Foto1",
    "Foto2",
    "Cena",
    "Opis",
    "Uwagi"
];

module.exports.identifier = function(item){
    var a,b,c,d,e;
    if(item.name.toLowerCase().indexOf("modul")!=-1){a=true}else{a=false};
    
}

module.exports.uiControls = [
    "singleline",
    "singleline",
    "multiline",
    "singleline"
];

module.exports.uiInputModifiers = [];
module.exports.uiOutputModifiers = [];

function inputModifierIndeksy(string){
    var uri = string.split(",");
    var pliki = uri.map(function(e){return e.split("/").pop().split(".")[0]});
    return pliki.join(" ");
};

function outputModifierIndeksy(string){

}