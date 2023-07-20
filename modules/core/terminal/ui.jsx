//@targetengine "aboutJS";

/*
Code for Import https://scriptui.joonas.me — (Triple click to select): 
{"activeId":2,"items":{"item-0":{"id":0,"type":"Dialog","parentId":false,"style":{"enabled":true,"varName":"terminal","windowType":"Palette","creationProps":{"su1PanelCoordinates":false,"maximizeButton":true,"minimizeButton":true,"independent":true,"closeButton":true,"borderless":false,"resizeable":false},"text":"aboutJS | terminal","preferredSize":[0,0],"margins":16,"orientation":"column","spacing":10,"alignChildren":["center","top"]}},"item-2":{"id":2,"type":"EditText","parentId":0,"style":{"enabled":true,"varName":"input","creationProps":{"noecho":false,"readonly":false,"multiline":true,"scrollable":false,"borderless":false,"enterKeySignalsOnChange":true},"softWrap":false,"text":"","justify":"left","preferredSize":[500,30],"alignment":"fill","helpTip":null}},"item-3":{"id":3,"type":"EditText","parentId":0,"style":{"enabled":true,"varName":"output","creationProps":{"noecho":false,"readonly":true,"multiline":true,"scrollable":true,"borderless":false,"enterKeySignalsOnChange":false},"softWrap":false,"text":"","justify":"left","preferredSize":[500,250],"alignment":null,"helpTip":null}}},"order":[0,3,2],"settings":{"importJSON":true,"indentSize":false,"cepExport":false,"includeCSSJS":true,"showDialog":true,"functionWrapper":false,"afterEffectsDockable":false,"itemReferenceList":"None"}}
*/

function _blinkCursor(timeout){
}

// TERMINAL
// ========
var terminal = new Window("window", undefined, undefined, { maximizeButton: true, minimizeButton: true, independent: false });
terminal.text = "aboutJS | terminal";
terminal.orientation = "column";
terminal.alignChildren = ["center", "top"];
terminal.spacing = 10;
terminal.margins = 16;



var output = terminal.add('statictext {properties: {name: "output", readonly: true, multiline: true, scrolling: true, borderless: true}}');
output.preferredSize.width = 500;
output.preferredSize.height = 250;
output.messages = [];
output.text = "";
output.enabled = true;
output.MessageColor = new Object.EMPTY("MessageColor ScriptUIPens");
output.MessageColor.RED = output.graphics.newPen(terminal.output.graphics.PenType.SOLID_COLOR, [1,0,0,1], 2);
output.MessageColor.GREEN = output.graphics.newPen(terminal.output.graphics.PenType.SOLID_COLOR, [0,1,0,1], 1);
output.MessageColor.BLUE = output.graphics.newPen(terminal.output.graphics.PenType.SOLID_COLOR, [0,0,1,1], 1);
output.MessageColor.ORANGE = output.graphics.newPen(terminal.output.graphics.PenType.SOLID_COLOR, [1,0.4,0,1], 2);
//output.graphics.backgroundColor = output.graphics.newBrush(output.graphics.BrushType.SOLID_COLOR, [0, 0, 0, 0.5])
//output.onChanging = function (event) {terminal.input.active = true;};


var input = terminal.add('edittext {properties: {name: "input", noecho: false, multiline: false, enterKeySignalsOnChange: true}}');
input.preferredSize.width = 500;
input.preferredSize.height = 32;
input.alignment = ["fill", "center"];
input.text = ""
input.lines = [];
input.lastLine = 0;

input.addEventListener("change", function () {
    var message = aboutJS.config.user.name + "> " + input.text
    terminal.output.messages.pop();
    terminal.output.messages.push(message);
    terminal.output.messages.push(">\n");
    terminal.output.text = terminal.output.messages.join("\n");
    terminal.input.lines.push(message);
    terminal.input.text = "";
    //event.preventDefault();
});

input.addEventListener("keyup", function (key) {
    switch (key) {
        case "Up":
            var userSelectedLine = terminal.input.lastLine - 1;
            if (userSelectedLine < 0) {
                return
            }
            break;
        case "Down":
            var userSelectedLine = terminal.input.lastLine + 1;
            if (userSelectedLine >= terminal.input.lastLine) {
                return
            }
            break;
        default: return;
    };

    return terminal.input.text = terminal.input.lines[userSelectedLine];
})

//terminal.addEventListener("activate", function () { terminal.input.active = true; })



//$.bp();

//terminal.addEventListener("keydown", function(kd){if (kd="Enter"){terminal.input.active=true;}});
//terminal.output.graphics = terminal.input.graphics;
terminal.input.active = true;
terminal.output.messages.push("aboutJS Framework " + aboutJS.config.aboutJS.version + " | " + app.name + " " + app.version);
terminal.output.messages.push(">\n")
terminal.output.text = terminal.output.messages.join("\n")
terminal.show();



























// var w = new Window ("dialog","My Scrollable Panel",[100,100,400,400]),

//        p1= w.add('panel',[0,50,300,250]),

//        p2= p1.add('panel',[0,0,280,800]),

//        s = p1.add('scrollbar', [280,0,300,170]);



// s.onChanging = function () {p2.location.y = s.value*(p1.bounds[3]-p1.bounds[1])/100 - s.value*(p2.bounds[3]-p2.bounds[1])/100};


// var terminal = new Window("window");
// terminal.text = "aboutJS Terminal | Framework v1.0.0"
// terminal.preferredSize.width = 800;
// terminal.preferredSize.height = 600;
// terminal.orientation = "column";
// terminal.alignChildren = ["left", "bottom"];
// terminal.margin = 10;
// terminal.resizeable = false;
// terminal.maximizebutton = false;




// var scrollablePanel = terminal.add("panel", [0,0,780,600]);
// var consoleOutput = scrollablePanel.add("panel", [0,0,730,2400]);
// consoleOutput.borderless=true;
// var scrollbar = scrollablePanel.add("scrollbar", [730,0,550,20]);
// scrollbar.onChanging = function () {consoleOutput.location.y = scrollbar.value*(scrollablePanel.bounds[3]-scrollablePanel.bounds[1])/100 - scrollbar.value*(consoleOutput.bounds[3]-consoleOutput.bounds[1])/100};
// //var outputPanel = scrollablePanel.add
// var consoleInput = terminal.add("edittext", undefined, "> ", {properties:{enterKeySignalsOnChange:true, multiline:true}});
// consoleInput.preferredSize.width = 780;

// terminal.show();