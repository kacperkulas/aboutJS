function create(data){
    var item = aboutJS.require("pageitem");

    "uwagi":2,
        "dopisek":4,
        "nazwa":5,
        "producent":6,
        "netto":10,
        "brutto":11
};

function stringify(input) {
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
};

function cenaFromData(){
    
}