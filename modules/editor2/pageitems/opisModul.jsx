module.exports.get = function(){
    return this.contents.replace(/\x03/gmi, "").replace(", różne rodzaje", "]").toLowerCase();
};
module.exports.set = function(content){
    var cArr = content.lines();
    var producent = cArr[0];
    var nazwa = cArr[1];
    var dopisek = cArr.slice(2);
    var result = [producent.toTitleCase(), "\r\x03", nazwa.toUpperCase(), "\r\x03\x03", dopisek.join("").replace("]", ", różne rodzaje")].join("");
    this.contents = result;
};

var ui = new Object.EMPTY("UI Comp");
ui.type = "multiline";
ui.label = "Opis(m)";

module.exports.ui = ui;