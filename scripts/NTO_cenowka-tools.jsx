//@targetengine "aboutJS"
function getTexts(target) {
    var tframes = target.allPageItems.whose(function (pi) { return pi instanceof TextFrame });
    var _contents = [];
    tframes.forEach(function (frame) {
        if (frame.tables.length == 0) {
            _contents.push(frame.texts.everyItem().getElements());
            return
        } else {
            _contents.push(frame.tables.firstItem().cells.everyItem().texts.everyItem().getElements());
        }
    });
    return _contents.flatten();
}

Text.prototype.set = function (text, mutator) {
    var _cont = (typeof mutator == "function") ? mutator(text) : text;
    $.writeln(_cont);
    var textlines = _cont.lines();
    this.lines.everyItem().getElements().forEach(function(line, i){
        // if(textlines[i].length == 0){return}
        line.contents = line.contents.replace(/^.+$(?:\r|\n)/gmi, textlines[i]);
    })
    return this.contents;
}


function uiConstructor(selection) {
    var references = app.selection.map(getTexts).flatten();
    //var data = references.get("contents");
    if (references.length == 0) {
        return;
    }


    function addField(target, name, data) {
        var index = target.children.length;
        var group1 = target.add("group", undefined, { name: "group_" + index });
        group1.orientation = "row";
        group1.alignChildren = ["left", "fill"];
        group1.spacing = 10;
        group1.margins = 0;
        group1.alignment = ["fill", "top"];

        var statictext1 = group1.add("statictext", undefined, undefined, { name: "label_" + index });
        statictext1.text = name;

        var data_n = group1.add('edittext {properties: {name: "data", multiline: true}}');
        data_n.text = data;
        data_n.preferredSize.width = 300;
    }

    var dialog = $.global["dialog"];
    dialog = new Window("dialog");
    dialog.text = "Edycja Tekstów";
    dialog.orientation = "column";
    dialog.alignChildren = ["center", "top"];
    dialog.spacing = 10;
    dialog.margins = 16;
    dialog.onClose = function retval(){
            $.global.dialogResults = references.map(function(r,i){
               return [r, dialog.panel1.children[i].data.text];
            })
        }
    

    // PANEL1
    // ======
    var panel1 = dialog.add("panel", undefined, undefined, { name: "panel1" });
    panel1.text = "pageItem [id] - layer";
    panel1.preferredSize.width = 300;
    panel1.orientation = "column";
    panel1.alignChildren = ["left", "top"];
    panel1.spacing = 10;
    panel1.margins = 10;

    references.forEach(function (frame) {
        addField(dialog.panel1, (frame.parent.name || frame.parent.id), (frame.contents || ""));
    })

    return dialog.show();

}
/*
Code for Import https://scriptui.joonas.me — (Triple click to select):
{"activeId":4,"items":{"item-0":{"id":0,"type":"Dialog","parentId":false,"style":{"enabled":true,"varName":null,"windowType":"Dialog","creationProps":{"su1PanelCoordinates":false,"maximizeButton":false,"minimizeButton":false,"independent":false,"closeButton":true,"borderless":false,"resizeable":false},"text":"Dialog","preferredSize":[0,0],"margins":16,"orientation":"column","spacing":10,"alignChildren":["center","top"]}},"item-1":{"id":1,"type":"Panel","parentId":0,"style":{"enabled":true,"varName":null,"creationProps":{"borderStyle":"etched","su1PanelCoordinates":false},"text":"pageItem [id] - layer","preferredSize":[300,0],"margins":10,"orientation":"column","spacing":10,"alignChildren":["left","top"],"alignment":null}},"item-2":{"id":2,"type":"Group","parentId":1,"style":{"enabled":true,"varName":null,"preferredSize":[0,0],"margins":0,"orientation":"row","spacing":10,"alignChildren":["left","fill"],"alignment":"fill"}},"item-3":{"id":3,"type":"EditText","parentId":2,"style":{"enabled":true,"varName":"data_n","creationProps":{"noecho":false,"readonly":false,"multiline":true,"scrollable":false,"borderless":false,"enterKeySignalsOnChange":false},"softWrap":false,"text":"data[n]","justify":"left","preferredSize":[300,0],"alignment":null,"helpTip":null}},"item-4":{"id":4,"type":"StaticText","parentId":2,"style":{"enabled":true,"varName":null,"creationProps":{"truncate":"none","multiline":false,"scrolling":false},"softWrap":false,"text":"name","justify":"left","preferredSize":[0,0],"alignment":null,"helpTip":null}}},"order":[0,1,2,4,3],"settings":{"importJSON":true,"indentSize":false,"cepExport":false,"includeCSSJS":true,"showDialog":true,"functionWrapper":false,"afterEffectsDockable":false,"itemReferenceList":"None"}}
*/

// DIALOG
// ======



// GROUP1
// ======


$.global["dialogResults"] = [];
uiConstructor(app.activeDocument.selection);
$.global.dialogResults.forEach(function(result){
    result[0].set(result[1]);
})
