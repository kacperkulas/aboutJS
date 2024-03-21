

var selection = require("selection");

var UI = (function UI() {
    var ui = new Window("palette", undefined, undefined, { minimizeButton: true, independent: true, resizeable: true });
    ui.text = "Dialog";
    ui.orientation = "column";
    ui.alignChildren = ["center", "top"];
    ui.spacing = 10;
    ui.margins = 16;

    // CONTAINER
    // =========
    var container = ui.add("group", undefined, { name: "container" });
    container.orientation = "row";
    container.alignChildren = ["left", "center"];
    container.spacing = 10;
    container.margins = 0;

    return ui
}())

function ui_textframe(reference) {
    // =========
    var textframe = this.add("panel", undefined, undefined, { name: "textframe" });
    textframe.text = "PageItem";
    textframe.orientation = "column";
    textframe.alignChildren = ["center", "center"];
    textframe.spacing = 10;
    textframe.margins = 10;

    // TEXTFRAMEGROUP
    // ==============
    var textframeGroup = textframe.add("group", undefined, { name: "textframeGroup" });
    textframeGroup.orientation = "row";
    textframeGroup.alignChildren = ["left", "center"];
    textframeGroup.spacing = 10;
    textframeGroup.margins = 0;

    var parastyleLabel = textframeGroup.add("statictext", undefined, undefined, { name: "parastyleLabel" });
    parastyleLabel.text = reference.paragraphs.everyItem().appliedParagraphStyle.join("\n");

    var contents = textframeGroup.add('edittext {properties: {name: "contents", multiline: true}}');
    contents.text = (!!reference.contents == true) ? reference.contents : "";
    contents.preferredSize.width = 245;
    contents.preferredSize.height = 25;

}

ui_textframe.call(UI, selection.firstitem);
UI.show()