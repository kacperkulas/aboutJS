var item = aboutJS.utils.emptyObject("Foto");
item.label = "Foto";
item.control = "singleline"
item.inputModifier = input;
item.outputModifier = output;
item.identifier = identify;
item.contentGetter = getter;
item.contentSetter = setter;

var standardPath = "file:/Volumes/lublin/_EUROCASH/EUROCASH%20FOTO/";

function identify(item) {
    if (item instanceof Rectangle && (item.name.toLowerCase().indexOf("foto") != -1)) {
        return true
    } else if (item instanceof Image && item.parent.name.toLowerCase().indexOf("foto") != -1) {
        return true
    } else {
        return false
    }
}

function input(string) {
    if(string == ""){
        return 
    }
    return string.split("/").pop().split(".")[0];
};

function output(string) {
    return standardPath + string + ".tif";
};

function getter(item) {
    var _item;
    switch (true) {
        case item instanceof Rectangle:
        case item instanceof TextFrame:
            _item = item;
            break;
        case item instanceof Image:
        case item instanceof Graphic:
            _item = item.parent;
            break;
    }if(_item.textFrames.itemByName("nrFoto").isValid == true){
        return output(_item.textFrames.itemByName("nrFoto").contents)
    }

    if (_item.contentType == ContentType.TEXT_TYPE && File(output(item.contents)).exists == false || _item.allGraphics.length == 0) {
        return null
    } else {
        return (_item.contentType == ContentType.GRAPHIC_TYPE) ? _item.allGraphics[0].itemLink.linkResourceURI : output(_item.contents);
    }
};

function setter(item, content) {
    if(typeof content == "undefined"){
        return false
    }
    var _item;
    switch (true) {
        case item instanceof Rectangle:
        case item instanceof TextFrame:
            _item = item;
            break;
        case item instanceof Image:
        case item instanceof Graphic:
            _item = item.parent;
            break;
    }

    if (File(content.replace("file:", "")).exists) {
        if (_item instanceof Rectangle) {
            _item.place(File(content.replace("file:", "")))
        }
        if (_item instanceof TextFrame) {
            _item.contents = "";
            _item.contentType = ContentType.GRAPHIC_TYPE;
            _item.place(File(content.replace("file:", "")))
        }
        _item.fit(FitOptions.PROPORTIONALLY)
        return true
    } else {
        if (_item instanceof TextFrame) {
            _item.contents = input(content);
            _item.textFramePreferences.verticalJustification = VerticalJustification.CENTER_ALIGN;
            _item.texts.everyItem().justification = Justification.CENTER_ALIGN;
            _item.texts.everyItem().fillColor = "C=4 M=99 Y=85 K=0";
            _item.texts.everyItem().appliedFont = "Lato\tBold";
            _item.texts.everyItem().pointSize = 14;
            return true
        } else {
            if (_item.allGraphics.length > 0) {
                _item.allGraphics[0].remove();
            }
            var fotoFrame = _item.textFrames.add(_item.itemLayer, LocationOptions.AT_BEGINNING, _item, {contents: input(content), name: "nrFoto"})
            _item.textFrames[0].textFramePreferences.verticalJustification = VerticalJustification.CENTER_ALIGN;
            _item.textFrames[0].textFramePreferences.autoSizingType = AutoSizingTypeEnum.HEIGHT_AND_WIDTH_PROPORTIONALLY;
            fotoFrame.texts[0].fillColor = "C=4 M=99 Y=85 K=0";
            fotoFrame.texts[0].appliedFont = "Lato\tBold";
            fotoFrame.texts[0].pointSize = 14;

            app.documents[0].align([_item, fotoFrame], AlignOptions.HORIZONTAL_CENTERS, AlignDistributeBounds.KEY_OBJECT, _item);
            app.documents[0].align([_item, fotoFrame], AlignOptions.VERTICAL_CENTERS, AlignDistributeBounds.KEY_OBJECT, _item);

            return true
        }
        return false
    }
}

module.exports = item;