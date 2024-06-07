//OPTIONS:
var maxKerningSteps = 5;
var kerningStepDelta = 5;
var b_displayKerningFailAlert = false;
/////////////////////////////////////////////////////////

module.exports.get = function () {
    return this.contents.replace(/^przy zakupie |^przy zakupie za /gmi, "").replace(/min |min. /gmi, "/").replace(/w mix|w mix./gmi, "%m").replace(/\r|\n/gmi, "").toLowerCase();
};

module.exports.set = function (content) {
    var prefix = (content.search(/\d+? zł/) != -1) ? "Przy zakupie za\n" : "Przy zakupie\n";
    var text = prefix + content.replace("/", "min. ").replace("%m", "w mix.");
    this.contents = text;
    this.recompose();
    // var fitSuccess = kernToFit.call(this);
    // if(!fitSuccess){
    //     if(b_displayKerningFailAlert){
    //         var alertMessage = this.name + "[" + this.id + "]\nNie udało się automatycznie zmieścić tekstu warunku w ramce przy domyślnych ustawieniach edytora.";
    //         alert(alertMessage);
    //     }else{
    //         aboutJS.beep();
    //     }
    //     return false;
    // }
    // return true;
};

module.exports.ui = new Object.EMPTY("UIComponent data");
module.exports.ui.type = "singleline";
module.exports.ui.label = "Warunek"


function kernToFit() {
    if(!this.overflows){
        return true
    };

    var initialKerning = this.characters.everyItem().kerningValue;
    if (initialKerning instanceof Array) {
        initialKerning = initialKerning[0];
    };

    var frameReference = this;
    var iterations = new Array(maxKerningSteps);
    iterations.forEach(function (step, stepindex) {
        if (!frameReference.overflows) {
            return;
        } else {
            frameReference.characters.everyItem().kerningValue -= Math.abs(kerningStepDelta);
            frameReference.recompose();
        }
    });
    if(this.overflows){
        this.characters.everyItem().kerningValue = initialKerning;
        return false;
    }else{
        return true
    }
}