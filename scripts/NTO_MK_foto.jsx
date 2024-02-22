//@targetengine "aboutJS"
var productLayer = app.activeDocument.layers.itemByName("produkty");

function getVisibleLayers(target) {
    if (target instanceof Rectangle) {
        return target.allGraphics.firstItem().graphicLayerOptions.graphicLayers.everyItem().getElements().whose(function (e) { return e.currentVisibility == true });
    } else if (target instanceof Image) {
        return target.graphicLayerOptions.graphicLayers.everyItem().getElements().whose(function (e) { return e.currentVisibility == true });
    } else {
        return null
    }
}

function createShadow() {

    var references = [];
    if (app.selection.length == 0) {
        return false
    };

    var items = app.selection.get("allGraphics").flatten();

    items.forEach(function (graphic, i, t) {

        var item = graphic.parent;
        var copies = [item.duplicate(), item.duplicate(), item.duplicate()];
        getVisibleLayers(graphic).lastItem().currentVisibility = false;
        var shadows = copies.map(function (e) {
            var layers = getVisibleLayers(e);
            layers.pop();
            layers.forEach(function (e) {
                return e.currentVisibility = false;
            })
            return e;
        })
        var shadowsGroup = app.activeDocument.groups.add(shadows, item.itemLayer, LocationOptions.AFTER, item, {name: "grupa_cienie"});
        shadowsGroup.transparencySettings.blendingSettings.blendMode = BlendMode.COLOR_BURN;
        var productGroup = app.activeDocument.groups.add([item, shadowsGroup], productLayer, LocationOptions.AT_BEGINNING, undefined, {name: "grupa_produkt"});
        references.push(productGroup);
    })
    return references;
}

function removeShadow(){
    
}

createShadow();