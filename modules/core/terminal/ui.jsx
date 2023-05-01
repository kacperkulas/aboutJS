var w = new Window ("dialog","My Scrollable Panel",[100,100,400,400]),

       p1= w.add('panel',[0,50,300,250]),

       p2= p1.add('panel',[0,0,280,800]),

       s = p1.add('scrollbar', [280,0,300,170]);



s.onChanging = function () {p2.location.y = s.value*(p1.bounds[3]-p1.bounds[1])/100 - s.value*(p2.bounds[3]-p2.bounds[1])/100};


var terminal = new Window("window");
terminal.text = "aboutJS Terminal | Framework v1.0.0"
terminal.preferredSize.width = 800;
terminal.preferredSize.height = 600;
terminal.orientation = "column";
terminal.alignChildren = ["left", "bottom"];
terminal.margin = 10;
terminal.resizeable = false;
terminal.maximizebutton = false;




var scrollablePanel = terminal.add("panel", [0,0,780,600]);
var consoleOutput = scrollablePanel.add("panel", [0,0,730,2400]);
consoleOutput.borderless=true;
var scrollbar = scrollablePanel.add("scrollbar", [730,0,550,20]);
scrollbar.onChanging = function () {consoleOutput.location.y = scrollbar.value*(scrollablePanel.bounds[3]-scrollablePanel.bounds[1])/100 - scrollbar.value*(consoleOutput.bounds[3]-consoleOutput.bounds[1])/100};
//var outputPanel = scrollablePanel.add
var consoleInput = terminal.add("edittext", undefined, "> ", {properties:{enterKeySignalsOnChange:true, multiline:true}});
consoleInput.preferredSize.width = 780;

terminal.show();