module = this;
var ad = app.activeDocument,
    aw = app.activeWindow,
    ap = aw.activePage,
    al = ad.activeLayer,
    _s = ad.selection

module.exports.optimizeGraphicLink = function(target){
    var _file, _link;
    switch(true){
        case target instanceof Rectangle:
            _link = target.allGraphics[0].itemLink;
            break;
        case target instanceof Graphic:
        case target instanceof Image:
            _link = target.itemLink;
            break;
    }
    _file = File(_link.linkResourceURI);


}
