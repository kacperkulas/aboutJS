var selection = require("selection");

module.exports.get = function () {
    return [this.textFrames[1].allPageItems[1].contents, this.textFrames[1].allPageItems[2].contents];
}

module.exports.set = function (contents) {
    this.textFrames[1].allPageItems[1].contents = contents[0];
    this.textFrames[1].allPageItems[2].contents= contents[0];
}


module.exports.ui = new Object.EMPTY("ui");
module.exports.ui.type = "custom";
module.exports.ui.label = "Pakiet";
module.exports.ui.constructor = function customconstructor(data) {

    // var c = this.add("group", undefined, { name: "cgroup" });
    // c.orientation = "column";

    var cgroup = this.add("group", undefined, { name: "cgroup" });
    cgroup.orientation = "row";
    cgroup.alignChildren = ["left", "center"];
    cgroup.spacing = 5;
    cgroup.margins = 0;

    var n1 = cgroup.add('edittext {properties: {name: "n1"}}');
    n1.text = data[0];

    var statictext1 = cgroup.add("statictext", undefined, undefined, { name: "statictext1" });
    statictext1.text = "+";

    var n2 = cgroup.add('edittext {properties: {name: "n2"}}');
    n2.text = data[1];
    n2.onDeactivate = function(){
        cgroup.window.close();
    }

    var statictext2 = cgroup.add("statictext", undefined, undefined, { name: "statictext2" });
    statictext2.text = "GRATIS";

    this.results = [n1.text, n2.text];
    return cgroup

};

/*
Code for Import https://scriptui.joonas.me — (Triple click to select): 
{"activeId":5,"items":{"item-0":{"id":0,"type":"Dialog","parentId":false,"style":{"enabled":true,"varName":null,"windowType":"Dialog","creationProps":{"su1PanelCoordinates":false,"maximizeButton":false,"minimizeButton":false,"independent":false,"closeButton":true,"borderless":false,"resizeable":false},"text":"Dialog","preferredSize":[0,0],"margins":16,"orientation":"row","spacing":5,"alignChildren":["center","fill"]}},"item-1":{"id":1,"type":"EditText","parentId":5,"style":{"enabled":true,"varName":"n1","creationProps":{"noecho":false,"readonly":false,"multiline":false,"scrollable":false,"borderless":false,"enterKeySignalsOnChange":false},"softWrap":false,"text":"","justify":"left","preferredSize":[0,0],"alignment":null,"helpTip":null}},"item-2":{"id":2,"type":"StaticText","parentId":5,"style":{"enabled":true,"varName":null,"creationProps":{"truncate":"none","multiline":false,"scrolling":false},"softWrap":false,"text":"+","justify":"left","preferredSize":[0,0],"alignment":null,"helpTip":null}},"item-3":{"id":3,"type":"EditText","parentId":5,"style":{"enabled":true,"varName":"n2","creationProps":{"noecho":false,"readonly":false,"multiline":false,"scrollable":false,"borderless":false,"enterKeySignalsOnChange":false},"softWrap":false,"text":"","justify":"left","preferredSize":[0,0],"alignment":null,"helpTip":null}},"item-4":{"id":4,"type":"StaticText","parentId":5,"style":{"enabled":true,"varName":null,"creationProps":{"truncate":"none","multiline":false,"scrolling":false},"softWrap":false,"text":"GRATIS","justify":"left","preferredSize":[0,0],"alignment":null,"helpTip":null}},"item-5":{"id":5,"type":"Group","parentId":0,"style":{"enabled":true,"varName":"cgroup","preferredSize":[0,0],"margins":0,"orientation":"row","spacing":5,"alignChildren":["left","center"],"alignment":null}}},"order":[0,5,1,2,3,4],"settings":{"importJSON":true,"indentSize":false,"cepExport":false,"includeCSSJS":true,"showDialog":true,"functionWrapper":false,"afterEffectsDockable":false,"itemReferenceList":"None"}}
*/

// DIALOG
// ======

// CGROUP
// ======


function setFrameContent(content) {
    var chars = this.characters.everyItem().contents;
    var lastAnchor = chars.lastIndexOf("\uFFFC");
    var firstAnchor = ((hasAnchoredOd.call(this) == true) ? 1 : 0);
    this.characters.itemByRange(firstAnchor, lastAnchor - 1).remove();
    this.insertionPoints[firstAnchor].contents = content;
}


function hasAnchoredOd() {
    var od = (this.contents.match(/\uFFFC/gi).length == 2 && this.characters[0].contents == "\uFFFC") ? true : false;
    return od
}



