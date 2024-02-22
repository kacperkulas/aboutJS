
var fotoPath = "/Volumes/lublin/_EUROCASH/EUROCASH%20FOTO/%index%.tif"

var ui = new Object.EMPTY("UI Components");
ui.label = "Foto";
ui.type = "singleline";

module.exports.get = function () {
    var index = removeTextFrame.call(this);
    if (index == false) {
        if(!!this.allGraphics[0] == false){
            return null
        }
        index = this.allGraphics[0].itemLink.linkResourceURI.split("/").pop().split(".")[0];
    }
    return index;
};
module.exports.set = function (index) {
    var file = File(getFotoPath(index));
    if(file.exists){
        this.place(file);
        this.fit(FitOptions.PROPORTIONALLY);
    }else{
        insertTextFrame.call(this, index);
    }
};
module.exports.ui = ui;

function getFotoPath(index) {
    var file = File(fotoPath.replace("%index%", index));
    if (file.exists) {
        return file.absoluteURI;
    } else {
        return null
    }
}


function insertTextFrame(content) {
    if (this.allGraphics.length != 0) {
        this.allGraphics[0].remove()
    };
    this.frameFittingOptions.fittingOnEmptyFrame = EmptyFrameFittingOptions.NONE;
    var fotoFrame;
    if(this.pageItems.itemByName("nrFoto").isValid == true){
        fotoFrame = this.pageItems.itemByName("nrFoto");
        fotoFrame.contents = content;
    }else{
        fotoFrame = this.textFrames.add(this.itemLayer, LocationOptions.AT_BEGINNING, undefined, { contents: "", name: "nrFoto" })
        fotoFrame.textFramePreferences.verticalJustification = VerticalJustification.CENTER_ALIGN;
        fotoFrame.textFramePreferences.autoSizingType = AutoSizingTypeEnum.HEIGHT_AND_WIDTH;
        fotoFrame.insertionPoints[0].fillColor = "C=4 M=99 Y=85 K=0";
        fotoFrame.insertionPoints[0].appliedFont = "Lato\tBold";
        fotoFrame.insertionPoints[0].justification = Justification.CENTER_ALIGN;
        fotoFrame.insertionPoints[0].contents = content;
        fotoFrame.texts.firstItem().pointSize = 10;
    }
    fotoFrame.fit(FitOptions.FRAME_TO_CONTENT);

    return true
}

function removeTextFrame() {
    this.frameFittingOptions.fittingOnEmptyFrame = EmptyFrameFittingOptions.PROPORTIONALLY;
    if (this.pageItems.itemByName("nrFoto").isValid == true){
        var c = this.allPageItems[0].contents;
        return c;
    } else {
        return false
    }
}