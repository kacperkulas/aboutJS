
/*
Code for Import https://scriptui.joonas.me — (Triple click to select): 
{"activeId":2,"items":{"item-0":{"id":0,"type":"Dialog","parentId":false,"style":{"enabled":true,"varName":"terminal","windowType":"Palette","creationProps":{"su1PanelCoordinates":false,"maximizeButton":false,"minimizeButton":false,"independent":true,"closeButton":true,"borderless":false,"resizeable":true},"text":"Terminal","preferredSize":[0,0],"margins":16,"orientation":"column","spacing":10,"alignChildren":["left","top"]}},"item-1":{"id":1,"type":"EditText","parentId":0,"style":{"enabled":true,"varName":"cli","creationProps":{"noecho":false,"readonly":false,"multiline":false,"scrollable":false,"borderless":true,"enterKeySignalsOnChange":true},"softWrap":false,"text":"command","justify":"left","preferredSize":[500,0],"alignment":null,"helpTip":null}},"item-2":{"id":2,"type":"EditText","parentId":0,"style":{"enabled":true,"varName":null,"creationProps":{"noecho":false,"readonly":true,"multiline":true,"scrollable":true,"borderless":false,"enterKeySignalsOnChange":false},"softWrap":false,"text":"EditText","justify":"left","preferredSize":[500,300],"alignment":null,"helpTip":null}}},"order":[0,2,1],"settings":{"importJSON":true,"indentSize":false,"cepExport":false,"includeCSSJS":true,"showDialog":true,"functionWrapper":false,"afterEffectsDockable":false,"itemReferenceList":"None"}}
*/ 

// TERMINAL
// ========
var terminal = new Window("palette", undefined, undefined, {independent: true, resizeable: true}); 
    terminal.text = "Terminal"; 
    terminal.orientation = "column"; 
    terminal.alignChildren = ["left","top"]; 
    terminal.spacing = 10; 
    terminal.margins = 16; 

var edittext1 = terminal.add('edittext {properties: {name: "edittext1", readonly: true, multiline: true, scrollable: true}}'); 
    edittext1.text = "EditText"; 
    edittext1.preferredSize.width = 500; 
    edittext1.preferredSize.height = 300; 

var cli = terminal.add('edittext {properties: {name: "cli", borderless: true, enterKeySignalsOnChange: true}}'); 
    cli.text = "command"; 
    cli.preferredSize.width = 500; 

module.exports.terminalUI = terminal;
