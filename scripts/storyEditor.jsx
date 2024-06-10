//@targetengine "aboutJS"
app.activeDocument.removeEventListener(Event.AFTER_SELECTION_CHANGED, update);
app.activeDocument.removeEventListener(Event.AFTER_SELECTION_ATTRIBUTE_CHANGED, update);
app.activeDocument.eventListeners.add(Event.AFTER_SELECTION_CHANGED, update, false, { name: "storyEditor_asc" });
app.activeDocument.eventListeners.add(Event.AFTER_SELECTION_ATTRIBUTE_CHANGED, update, false, { name: "storyEditor_asac" });

function b_hasTextFrames(item) {
    var all = item.allPageItems;
    var rt = all.map(b_isTextFrame).indexOf(true);
    if (rt == -1) {
        return false
    } else {
        return true
    }
}
function n_topTextFrameIndex(item) {
    var all = item.allPageItems;
    var rt = all.map(b_isTextFrame).indexOf(true);
    return rt
}

function b_isTextFrame(item) {
    if (item.isValid && item.constructor.name == "TextFrame" && item.hasOwnProperty("parentStory")) {
        return true
    } else {
        return false
    }
}

function pitm_topTextFrame(itemArray) {
    var topframe;
    [itemArray].flatten().forEach(function (e) {
        var is = b_isTextFrame(e),
            has = b_hasTextFrames(e);

        if (is) {
            topframe = e;
        } else if (has) {
            topframe = e.allPageItems[n_topTextFrameIndex(e)];
        } else {
            topframe = null;
        }
    })
    return topframe
}

function update() {
    if (strye.window.isValid == false) {
        return
    };
    if (app.selection.length == 0) {
        strye.activeStory = null;
        strye.window.panel1.edittext1.text = "";
        strye.window.panel1.text = "Brak zaznaczenia"
        return
    };

    strye.activeStory = pitm_topTextFrame(app.selection).parentStory;
    if (strye.activeStory == null) {
        return
    }

    strye.window.panel1.text = "Wątek [" + strye.activeStory.id + "]";
    strye.window.panel1.edittext1.text = strye.activeStory.contents;
    if (strye.window.visible == false) {
        return strye.window.show();
    } else {
        return
    }
}


function setContents() {
    if(!ScriptUI.environment.keyboardState.ctrlKeyKey){return aboutJS.beep()};
    var change = new String(strye.window.panel1.edittext1.text);
    strye.activeStory.contents = change;
    strye.activeStory.parent.recompose();
    //strye.window.hide();
    return
}

function setContents2() {
    var change = new String(strye.window.panel1.edittext1.text);
    strye.activeStory.contents = change;
    strye.activeStory.parent.recompose();
    //strye.window.hide();
    return
}

function end() {
    $.global.storyEditor = null;
    strye.window = null;
    strye = null;
    app.activeDocument.eventListeners.itemByName("storyEditor_asc").remove();
    app.activeDocument.eventListeners.itemByName("storyEditor_asac").remove();
    pp.activeDocument.removeEventListener(Event.AFTER_SELECTION_CHANGED, update);
    app.activeDocument.removeEventListener(Event.AFTER_SELECTION_ATTRIBUTE_CHANGED, update);
    return
}



$.global.storyEditor = new Object.EMPTY("aboutJS Story Editor");
var strye = $.global.storyEditor;
strye.activeStory = null;
strye.window = (function () {
    // PALETTE
    // =======
    var palette = new Window("palette", undefined, undefined, { independent: true, resizeable: true });
    palette.text = "aboutJS Edytor Tekstów";
    palette.preferredSize.width = 500;
    palette.preferredSize.height = 200;
    palette.orientation = "column";
    palette.alignChildren = ["fill", "top"];
    palette.spacing = 10;
    palette.margins = 16;
    // PANEL1
    // ======
    var panel1 = palette.add("panel", undefined, undefined, { name: "panel1" });
    panel1.text = "piname";
    panel1.orientation = "row";
    panel1.alignChildren = ["fill", "center"];
    panel1.spacing = 10;
    panel1.margins = 10;

    var edittext1 = panel1.add('edittext {properties: {name: "edittext1", multiline: true, scrollable: true}}');
    edittext1.text = "EditText";
    edittext1.preferredSize.width = 400;
    edittext1.preferredSize.height = 150;
    edittext1.alignment = ["center", "fill"];

    edittext1.addEventListener("change",setContents, false )
    palette.addEventListener("blur", setContents2, false);
    palette.addEventListener("close", end, false);
    return palette
}());

strye.window.show();
/*
Code for Import https://scriptui.joonas.me — (Triple click to select): 
{"activeId":1,"items":{"item-0":{"id":0,"type":"Dialog","parentId":false,"style":{"enabled":true,"varName":null,"windowType":"Palette","creationProps":{"su1PanelCoordinates":false,"maximizeButton":false,"minimizeButton":false,"independent":true,"closeButton":true,"borderless":false,"resizeable":true},"text":"Dialog","preferredSize":[500,200],"margins":16,"orientation":"column","spacing":10,"alignChildren":["fill","top"]}},"item-1":{"id":1,"type":"Panel","parentId":0,"style":{"enabled":true,"varName":null,"creationProps":{"borderStyle":"etched","su1PanelCoordinates":false},"text":"piname","preferredSize":[0,0],"margins":10,"orientation":"row","spacing":10,"alignChildren":["left","center"],"alignment":null}},"item-2":{"id":2,"type":"EditText","parentId":1,"style":{"enabled":true,"varName":null,"creationProps":{"noecho":false,"readonly":false,"multiline":true,"scrollable":true,"borderless":false,"enterKeySignalsOnChange":false},"softWrap":false,"text":"EditText","justify":"left","preferredSize":[400,150],"alignment":"fill","helpTip":null}},"item-3":{"id":3,"type":"Group","parentId":1,"style":{"enabled":true,"varName":null,"preferredSize":[0,0],"margins":0,"orientation":"column","spacing":15,"alignChildren":["fill","top"],"alignment":null}},"item-5":{"id":5,"type":"Button","parentId":3,"style":{"enabled":true,"varName":null,"text":"Anuluj","justify":"center","preferredSize":[0,0],"alignment":null,"helpTip":null}},"item-6":{"id":6,"type":"Button","parentId":3,"style":{"enabled":true,"varName":null,"text":"Pisz","justify":"center","preferredSize":[0,102],"alignment":null,"helpTip":null}}},"order":[0,1,2,3,5,6],"settings":{"importJSON":true,"indentSize":false,"cepExport":false,"includeCSSJS":true,"showDialog":true,"functionWrapper":false,"afterEffectsDockable":false,"itemReferenceList":"None"}}
*/

