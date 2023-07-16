var item = aboutJS.utils.emptyObject("Foto");
item.label = "Foto";
item.control = "singleline"
item.inputModifier = input;
item.outputModifier = output;
item.identifier = identify;
item.contentGetter = getter;
item.contentSetter = setter;

//var standardPath = "/Volumes/lublin/_EUROCASH/EUROCASH%20FOTO/";
var standardPath = "F:/###GAZETKI/__FOTO/";


function identify(item) {
    if (item instanceof Rectangle && (item.name.toLowerCase().indexOf("foto") != -1)) {
        return true
    } else {
        return false
    }
}

function input(string) {
    if (!!string == false) {
        return ""
    } else {
        return string.split("/").pop().split(".")[0];
    }
};

function output(string) {
    if (!!string == false) {
        return "";
    } else {
        return standardPath + string + ".tif";
    }
};

function getter(item) {
    var content;
    content = _removeTextFrame(item);
    if(content == false){
        if(item.allGraphics.length != 0){
            content = input(item.allGraphics[0].itemLink.linkResourceURI);
        }else{
            content = input(content);
        }
    }
    return content
};

function setter(item, content) {
    if (typeof content == "undefined") {
        return false
    }

    if(File(content).exists){
        item.place(File(content));
        item.fit(FitOptions.PROPORTIONALLY);
        return true
    }else{
        _insertTextFrame(item, input(content));
        return true
    }
}

function _insertTextFrame(item, content) {
    if(item.allGraphics.length!=0){
        item.allGraphics[0].remove()
    };
    item.frameFittingOptions.fittingOnEmptyFrame = EmptyFrameFittingOptions.NONE;
    var fotoFrame = item.textFrames.add(item.itemLayer, LocationOptions.AT_BEGINNING, undefined, {contents: "",name: "nrFoto"})
    fotoFrame.textFramePreferences.verticalJustification = VerticalJustification.CENTER_ALIGN;
    // fotoFrame.horizontalScale = 100;
    // fotoFrame.verticalScale = 100;
    fotoFrame.textFramePreferences.autoSizingType = AutoSizingTypeEnum.HEIGHT_AND_WIDTH;
    fotoFrame.insertionPoints[0].fillColor = "C=4 M=99 Y=85 K=0";
    fotoFrame.insertionPoints[0].appliedFont = "Lato\tBold";
    //fotoFrame.insertionPoints[0].pointSize = 14;
    fotoFrame.insertionPoints[0].justification = Justification.CENTER_ALIGN;
    fotoFrame.insertionPoints[0].contents = content;
    fotoFrame.texts.firstItem().pointSize = 10;
    fotoFrame.fit(FitOptions.FRAME_TO_CONTENT);
    // app.documents[0].align([item, fotoFrame], AlignOptions.HORIZONTAL_CENTERS, AlignDistributeBounds.KEY_OBJECT, item);
    // app.documents[0].align([item, fotoFrame], AlignOptions.VERTICAL_CENTERS, AlignDistributeBounds.KEY_OBJECT, item);

    return true
}

function _removeTextFrame(item){
    item.frameFittingOptions.fittingOnEmptyFrame = EmptyFrameFittingOptions.PROPORTIONALLY;
    if(item.textFrames.firstItem().isValid==true){
        var c = item.textFrames.firstItem().contents;
        item.textFrames.firstItem().remove();
        return c;
    }else{
        return false
    }
}

module.exports = item;