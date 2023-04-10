var object = {};
var textObject;

function createObject(){
    var stop = false;
   
    while(stop == false){
        
    }
}

function UI(){    
/*
Code for Import https://scriptui.joonas.me — (Triple click to select): 
{"activeId":1,"items":{"item-0":{"id":0,"type":"Dialog","parentId":false,"style":{"enabled":true,"varName":null,"windowType":"Dialog","creationProps":{"su1PanelCoordinates":false,"maximizeButton":false,"minimizeButton":false,"independent":false,"closeButton":true,"borderless":false,"resizeable":false},"text":"Dialog","preferredSize":[300,700],"margins":16,"orientation":"column","spacing":10,"alignChildren":["center","bottom"]}},"item-1":{"id":1,"type":"EditText","parentId":3,"style":{"enabled":true,"varName":"input","creationProps":{"noecho":false,"readonly":false,"multiline":true,"scrollable":false,"borderless":false,"enterKeySignalsOnChange":false},"softWrap":false,"text":"","justify":"left","preferredSize":[250,0],"alignment":null,"helpTip":"property:value - add value\\nproperty - remove or insert undefined\\nspaces are removed."}},"item-2":{"id":2,"type":"Panel","parentId":0,"style":{"enabled":true,"varName":null,"creationProps":{"borderStyle":"etched","su1PanelCoordinates":false},"text":"Object","preferredSize":[250,0],"margins":10,"orientation":"column","spacing":10,"alignChildren":["left","top"],"alignment":"center"}},"item-3":{"id":3,"type":"Panel","parentId":0,"style":{"enabled":true,"varName":null,"creationProps":{"borderStyle":"etched","su1PanelCoordinates":false},"text":"Input","preferredSize":[250,0],"margins":10,"orientation":"column","spacing":10,"alignChildren":["left","top"],"alignment":"center"}},"item-4":{"id":4,"type":"Group","parentId":3,"style":{"enabled":true,"varName":null,"preferredSize":[0,0],"margins":0,"orientation":"row","spacing":10,"alignChildren":["center","bottom"],"alignment":"center"}},"item-5":{"id":5,"type":"Button","parentId":4,"style":{"enabled":true,"varName":"remove","text":"Remove","justify":"center","preferredSize":[0,0],"alignment":null,"helpTip":null}},"item-6":{"id":6,"type":"Button","parentId":4,"style":{"enabled":true,"varName":"add","text":"ADD","justify":"center","preferredSize":[100,0],"alignment":null,"helpTip":null}},"item-7":{"id":7,"type":"StaticText","parentId":2,"style":{"enabled":true,"varName":"preview","creationProps":{"truncate":"none","multiline":false,"scrolling":false},"softWrap":false,"text":"","justify":"left","preferredSize":[250,600],"alignment":null,"helpTip":null}},"item-8":{"id":8,"type":"Group","parentId":0,"style":{"enabled":true,"varName":null,"preferredSize":[0,0],"margins":0,"orientation":"row","spacing":10,"alignChildren":["left","center"],"alignment":null}},"item-9":{"id":9,"type":"Button","parentId":8,"style":{"enabled":true,"varName":null,"text":"Generate config","justify":"center","preferredSize":[0,0],"alignment":null,"helpTip":null}},"item-10":{"id":10,"type":"Button","parentId":8,"style":{"enabled":true,"varName":null,"text":"Exit","justify":"center","preferredSize":[0,0],"alignment":null,"helpTip":null}}},"order":[0,2,7,3,1,4,5,6,8,10,9],"settings":{"importJSON":true,"indentSize":false,"cepExport":false,"includeCSSJS":true,"showDialog":true,"functionWrapper":false,"afterEffectsDockable":false,"itemReferenceList":"None"}}
*/ 

// DIALOG
// ======
var dialog = new Window("dialog"); 
    dialog.text = "Dialog"; 
    dialog.preferredSize.width = 300; 
    dialog.preferredSize.height = 700; 
    dialog.orientation = "column"; 
    dialog.alignChildren = ["center","bottom"]; 
    dialog.spacing = 10; 
    dialog.margins = 16; 

// PANEL1
// ======
var panel1 = dialog.add("panel", undefined, undefined, {name: "panel1"}); 
    panel1.text = "Object"; 
    panel1.preferredSize.width = 250; 
    panel1.orientation = "column"; 
    panel1.alignChildren = ["left","top"]; 
    panel1.spacing = 10; 
    panel1.margins = 10; 
    panel1.alignment = ["center","bottom"]; 

var preview = panel1.add("statictext", undefined, undefined, {name: "preview"}); 
    preview.preferredSize.width = 250; 
    preview.preferredSize.height = 600; 

// PANEL2
// ======
var panel2 = dialog.add("panel", undefined, undefined, {name: "panel2"}); 
    panel2.text = "Input"; 
    panel2.preferredSize.width = 250; 
    panel2.orientation = "column"; 
    panel2.alignChildren = ["left","top"]; 
    panel2.spacing = 10; 
    panel2.margins = 10; 
    panel2.alignment = ["center","bottom"]; 

var input = panel2.add('edittext {properties: {name: "input", multiline: true}}'); 
    input.helpTip = "property:value - add value\nproperty - remove or insert undefined\nspaces are removed."; 
    input.preferredSize.width = 250; 

// GROUP1
// ======
var group1 = panel2.add("group", undefined, {name: "group1"}); 
    group1.orientation = "row"; 
    group1.alignChildren = ["center","bottom"]; 
    group1.spacing = 10; 
    group1.margins = 0; 
    group1.alignment = ["center","top"]; 

var remove = group1.add("button", undefined, undefined, {name: "remove"}); 
    remove.text = "Remove"; 

var add = group1.add("button", undefined, undefined, {name: "add"}); 
    add.text = "ADD"; 
    add.preferredSize.width = 100; 

// GROUP2
// ======
var group2 = dialog.add("group", undefined, {name: "group2"}); 
    group2.orientation = "row"; 
    group2.alignChildren = ["left","center"]; 
    group2.spacing = 10; 
    group2.margins = 0; 

var button1 = group2.add("button", undefined, undefined, {name: "button1"}); 
    button1.text = "Exit"; 

var button2 = group2.add("button", undefined, undefined, {name: "button2"}); 
    button2.text = "Generate config"; 
};

function remove(input){
    
}

function save(){
    var file = File.selectDialog();
    file = new File(file.fullName);
    file.open("w");
    file.write(object.toSource());
    file.close();
}