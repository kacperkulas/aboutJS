var projectSettingsString = aboutJS.utils.readFile(__root+"/projects/eurocash/eurocash.json");
var JSON = aboutJS.require("JSON");
var settings = JSON.parse(projectSettingsString, aboutJS.utils.reviver);
var fs = aboutJS.config.user.fs;

module.exports.fotoPathRelink = function fotoPathRelink(value){
    return settings.imageResourcesPath[fs] + value + ".tif";
};

module.exports.toPunctuation = function toPunctuation(input) {
    var replacements = [
        ["\n", "\u00AC"],
        ["\r", "\u00B6"],
        ["\x03", "\u005C"],
        [" ", "\u00B7"],
        ["\u00A0", "\u2227"]
    ]
    var displayedString = new String(input)
    replacements.forEach(function (e) {
        displayedString = displayedString.replace(RegExp(e[0], "gm"), e[1]);
    });
    displayedString += "\uFE5F"
    return displayedString;
}