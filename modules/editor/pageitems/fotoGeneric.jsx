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
    return ("TextFrame, Rectangle, Image, Graphic".indexOf(item.constructor.name)!=-1) && ((item.name.search(/foto/i) != -1));
}//TODO: lepsza identyfikacja

function input(string) {
    return string.split("/").pop().split(".")[0];
};

function output(string) {
    return standardPath + string + ".tif";
};

function getter(item) {
    var _cnt;
        if (item.contentType == ContentType.TEXT_TYPE) {
            if (typeof item.contents == "undefined" || item.contents == "") {
                item.contentType = ContentType.GRAPHIC_TYPE;
                item.place(output(0));
            } else {
                _cnt = item.contents;
                item.contents = "";
                item.contentType = ContentType.GRAPHIC_TYPE;
                item.place(output(_cnt));
            }
    };

    if (item.allGraphics.length == 0) {
        item.place(output(0));
    }

    return item.allGraphics[0].itemLink.linkResourceURI;
};

function setter(item, content) {
    if(File(content.replace("file:", "")).exists==false){
        if(item.allGraphics.length != 0){
            item.allGraphics[0].remove();
        }
        item.contentType = ContentType.TEXT_TYPE;
        item.contents = input(content);
        return
    }else{
        if(item.contentType == ContentType.TEXT_TYPE){
            item.contents = "";
            item.contentType = ContentType.GRAPHIC_TYPE;
            item.place(content);
        }else{
            if(item.allGraphics.length == 0){
                item.place(content);
            }else{
                item.itemLink.reinitLink(content);
            }
        }
    }

}

module.exports = item;