function run() {
    //@targetengine "aboutJS"
    if (typeof aboutJS.memory.storyWindowBounds_centered == "undefined") {
        aboutJS.memory.storyWindowBounds_centered = getBounds();
    }

    [app.selection, app.selection.get("allPageItems")].flatten().get("parentStory").nonEmpty().forEach(function (story) { var win = story.storyEdit(); win.bounds = aboutJS.memory.storyWindowBounds_centered; })
}


function getBounds() {
    var Geometry = require("geometry");
    var screen = new Geometry(app.activeWindow.bounds)//[5120, 2280];
    var swindowSize = [500, 300];
    var swindowBounds = [];
    var calcs = {
        top: Math.floor((screen.height / 2) - (swindowSize[1] / 2)),
        left: Math.floor((screen.width / 2) - (swindowSize[0] / 2)),
        bottom: Math.floor((screen.height / 2) + (swindowSize[1] / 2)),
        right: Math.floor((screen.width / 2) + (swindowSize[0] / 2))
    }
    swindowBounds[0] = calcs.top;
    swindowBounds[1] = calcs.left;
    swindowBounds[2] = calcs.bottom;
    swindowBounds[3] = calcs.right;
    $.writeln(swindowBounds); //DEBUG

    return swindowBounds;
}

if(typeof this.__filename != "undefined"){
    module.exports = {
        run: run,
        info: {
            name: "Edytuj w edytorze wątków (środek ekranu)",
            description: "Włącza wbudowany edytor wątków oparty o zawartość zaznaczonych wątków.\nDla wielu obiektów tworzy oddzielne okna.\nOkna są wycentrowane względem pozycji głównego okna dokumentu\n[Argumenty] : brak."
        }
    }
}else{
    run();
}