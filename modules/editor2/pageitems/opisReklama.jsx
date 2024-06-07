function get(){
    return this.contents.toLowerCase().replace("\r", "\n").replace("\nróżne rodzaje", "]");
};

function set(contents){
    var sanitized = contents.replace("]", "\nróżne rodzaje");
    var gramatura = sanitized.match(/([0-9xw ,]+ [\w\S]+)(?!=\n\])/gmi);
    if(sanitized.lines().length == 2 && gramatura instanceof Array){
        sanitized = sanitized.replace(gramatura[0], "\n"+gramatura[0].replace(/^ /, ""));
    }
    this.contents = sanitized;
    this.recompose();
    this.lines.everyItem().pointSize = 7;
    this.characters.everyItem().appliedFont = "Lato\tRegular";
    //this.characters.everyItem().fillColor = "Black";
    this.lines[0].appliedFont= "Lato\tBlack";
};

var ui = new Object.EMPTY("UI Components");
ui.label = "Opis(r)";
ui.type = "multiline";

module.exports.get = get;
module.exports.set = set;
module.exports.ui = ui;;
