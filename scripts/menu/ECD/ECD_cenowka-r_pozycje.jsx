var margin = 1; //mm

function makeHorizontal(pageitem){
    if(pageitem.pageItems.itemByName("opisReklama").isValid == false){
        return
    };

    var descFrm = pageitem.pageItems.itemByName("opisReklama");
    var prcFrm = pageitem.pageItems.itemByName("cenaReklama");
    var prcWidth = prcFrm.geometricBounds[3]-prcFrm.geometricBounds[1];
    var dscHeight = descFrm.geometricBounds[2] - descFrm.geometricBounds[0];

    var movement = [prcWidth + margin, -(dscHeight + margin)];
    descFrm.move(undefined,movement);
}

function hz(){
    app.selection.forEach(function(e,i,t){
        makeHorizontal(e)
    })
}

app.doScript(hz, ScriptLanguage.JAVASCRIPT,undefined, UndoModes.FAST_ENTIRE_SCRIPT, "Cenówka poziomo");