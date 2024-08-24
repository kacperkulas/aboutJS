//@targetengine "aboutJS";
var Geometry = require("geometry");
var Config = require.local("scripts/ECC_itemnames.json");

var grep = Object.EMPTY("Process-specific GREP Queries");

function process() {
    this.modules
}

function ECCModule(reference) {
    if (!(reference instanceof Group || reference instanceof Array)) {
        return null
    }
    this.index;
    this.group = reference;
    this.frames = new Object.EMPTY("Frames");
    this.frames.opis = this.group.pageItems.itemByName(Config.names.OPIS);
    this.frames.cena = this.group.pageItems.itemByName(Config.names.CENA);
    this.frames.foto = this.group.pageItems.itemByName(Config.names.FOTO);
    this.frames.uwagi = this.group.pageItems.itemByName(Config.names.UWAGI);
    this.frames.akcja = this.group.pageItems.itemByName(Config.names.AKCJA);
    this.frames.piktogramy = this.group.pageItems.itemByName(Config.names.PIKTOGRAMY);
    this.frames.background = this.group.pageItems.itemByName(Config.names.TLO);

    for (var frame in this.frames) {
        if (frame == "toString") {
            continue
        }
        if (this.frames[frame].isValid == false) {
            this.frames[frame] = undefined;
        }
    }

    this.type = logicGetType.call(this);

}

ECCModule.prototype.mark = function(reason){
    var message = ["M", this.index, ": ", reason.toLowerCase()].join();
    app.activeDocument.bookmarks.add(this.group.parentPage, {name: message});
    return $.writeln(message); //DEBUG
}



function processGetModules() {
    var pages = app.activeDocument.pages.everyItem().getElements();
    pages.map(function (page, pagenumber) {
        var groups
    })
}

function logicAkcja() {
    if (typeof this.frames.uwagi != "undefined" && this.frames.uwagi.contents.includes("A:\r")) {
        this.frames.akcja.remove();
    } else {
        this.frames.akcja.fit(FitOptions.FRAME_TO_CONTENT);
    }
}

function logicOpis() {
    var self = this;
    if (
        typeof this.frames.opis.contents == "undefined" ||
        this.frames.opis.contents.match(/\w?/gmi).length == 0 && this.type.includes("reklama") == false
    ) {
       return this.mark("Niekompletny opis");
    } else {
        var repl = Config.replacements.opis;
        for(var r in repl){
            this.frames.opis.contents = this.frames.opis.contents.replace(new RegExp(r, "gmi"), repl[r]);
        }
    }
}

function moduleGetType() {
    var query = /(?<=R:[ ]?).+$/m;
    if (typeof this.frames.uwagi == "undefined") {
        return undefined
    } else {
        return this.frames.uwagi.contents.toLowerCase().match(query).firstItem();
    }
}