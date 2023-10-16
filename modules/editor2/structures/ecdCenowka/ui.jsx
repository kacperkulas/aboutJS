
/*
Code for Import https://scriptui.joonas.me — (Triple click to select): 
{"activeId":8,"items":{"item-0":{"id":0,"type":"Dialog","parentId":false,"style":{"enabled":true,"varName":null,"windowType":"Dialog","creationProps":{"su1PanelCoordinates":false,"maximizeButton":false,"minimizeButton":false,"independent":false,"closeButton":true,"borderless":false,"resizeable":false},"text":"Dialog","preferredSize":[0,0],"margins":16,"orientation":"column","spacing":10,"alignChildren":["center","top"]}},"item-1":{"id":1,"type":"Group","parentId":0,"style":{"enabled":true,"varName":"functionsGroup","preferredSize":[285,70],"margins":0,"orientation":"column","spacing":10,"alignChildren":["center","center"],"alignment":null}},"item-2":{"id":2,"type":"DropDownList","parentId":3,"style":{"enabled":true,"varName":"layoutChoice","text":"DropDownList","listItems":"Pionowo,Poziomo","preferredSize":[0,0],"alignment":null,"selection":0,"helpTip":null}},"item-3":{"id":3,"type":"Group","parentId":10,"style":{"enabled":true,"varName":"layoutGroup","preferredSize":[0,0],"margins":0,"orientation":"row","spacing":10,"alignChildren":["left","center"],"alignment":null}},"item-4":{"id":4,"type":"StaticText","parentId":3,"style":{"enabled":true,"varName":"label1","creationProps":{"truncate":"none","multiline":false,"scrolling":false},"softWrap":false,"text":"Pozycja","justify":"left","preferredSize":[0,0],"alignment":null,"helpTip":null}},"item-5":{"id":5,"type":"Checkbox","parentId":11,"style":{"enabled":true,"varName":"backgroundChk","text":"Tło cenówki","preferredSize":[0,0],"alignment":null,"helpTip":null}},"item-6":{"id":6,"type":"Checkbox","parentId":11,"style":{"enabled":true,"varName":"shadowChck","text":"Cień","preferredSize":[0,0],"alignment":null,"helpTip":null}},"item-7":{"id":7,"type":"Group","parentId":10,"style":{"enabled":true,"varName":"colorGroup","preferredSize":[0,0],"margins":0,"orientation":"row","spacing":10,"alignChildren":["left","center"],"alignment":null}},"item-8":{"id":8,"type":"StaticText","parentId":7,"style":{"enabled":true,"varName":"label2","creationProps":{"truncate":"none","multiline":false,"scrolling":false},"softWrap":false,"text":"Kolor","justify":"left","preferredSize":[0,0],"alignment":null,"helpTip":null}},"item-9":{"id":9,"type":"DropDownList","parentId":7,"style":{"enabled":true,"varName":"colorChoice","text":"DropDownList","listItems":"Standard,Biały,Czarny","preferredSize":[0,0],"alignment":null,"selection":0,"helpTip":null}},"item-10":{"id":10,"type":"Group","parentId":1,"style":{"enabled":true,"varName":"row0","preferredSize":[0,0],"margins":0,"orientation":"row","spacing":10,"alignChildren":["left","center"],"alignment":null}},"item-11":{"id":11,"type":"Group","parentId":1,"style":{"enabled":true,"varName":"row1","preferredSize":[0,0],"margins":0,"orientation":"row","spacing":10,"alignChildren":["left","center"],"alignment":null}},"item-12":{"id":12,"type":"Checkbox","parentId":11,"style":{"enabled":true,"varName":"glowChck","text":"Blask","preferredSize":[0,0],"alignment":null,"helpTip":null}},"item-13":{"id":13,"type":"Button","parentId":11,"style":{"enabled":true,"varName":"transformModule","text":"Moduł","justify":"center","preferredSize":[0,0],"alignment":null,"helpTip":null}}},"order":[0,1,10,3,4,2,7,8,9,11,5,6,12,13],"settings":{"importJSON":true,"indentSize":false,"cepExport":false,"includeCSSJS":true,"showDialog":true,"functionWrapper":false,"afterEffectsDockable":false,"itemReferenceList":"None"}}
*/ 

module.exports.ui = function(){
    
// FUNCTIONSGROUP
// ==============
var functionsGroup = this.add("group", undefined, {name: "functionsGroup"}); 
functionsGroup.preferredSize.width = 285; 
functionsGroup.preferredSize.height = 70; 
functionsGroup.orientation = "column"; 
functionsGroup.alignChildren = ["center","center"]; 
functionsGroup.spacing = 10; 
functionsGroup.margins = 0; 

// ROW0
// ====
var row0 = functionsGroup.add("group", undefined, {name: "row0"}); 
row0.orientation = "row"; 
row0.alignChildren = ["left","center"]; 
row0.spacing = 10; 
row0.margins = 0; 

// LAYOUTGROUP
// ===========
var layoutGroup = row0.add("group", undefined, {name: "layoutGroup"}); 
layoutGroup.orientation = "row"; 
layoutGroup.alignChildren = ["left","center"]; 
layoutGroup.spacing = 10; 
layoutGroup.margins = 0; 

var label1 = layoutGroup.add("statictext", undefined, undefined, {name: "label1"}); 
label1.text = "Pozycja"; 

var layoutChoice_array = ["Pionowo","Poziomo"]; 
var layoutChoice = layoutGroup.add("dropdownlist", undefined, undefined, {name: "layoutChoice", items: layoutChoice_array}); 
layoutChoice.selection = 0; 

// COLORGROUP
// ==========
var colorGroup = row0.add("group", undefined, {name: "colorGroup"}); 
colorGroup.orientation = "row"; 
colorGroup.alignChildren = ["left","center"]; 
colorGroup.spacing = 10; 
colorGroup.margins = 0; 

var label2 = colorGroup.add("statictext", undefined, undefined, {name: "label2"}); 
label2.text = "Kolor"; 

var colorChoice_array = ["Standard","Biały","Czarny"]; 
var colorChoice = colorGroup.add("dropdownlist", undefined, undefined, {name: "colorChoice", items: colorChoice_array}); 
colorChoice.selection = 0; 

// ROW1
// ====
var row1 = functionsGroup.add("group", undefined, {name: "row1"}); 
row1.orientation = "row"; 
row1.alignChildren = ["left","center"]; 
row1.spacing = 10; 
row1.margins = 0; 

var backgroundChk = row1.add("checkbox", undefined, undefined, {name: "backgroundChk"}); 
backgroundChk.text = "Tło cenówki"; 

var shadowChck = row1.add("checkbox", undefined, undefined, {name: "shadowChck"}); 
shadowChck.text = "Cień"; 

var glowChck = row1.add("checkbox", undefined, undefined, {name: "glowChck"}); 
glowChck.text = "Blask"; 

var transformModule = row1.add("button", undefined, undefined, {name: "transformModule"}); 
transformModule.text = "Moduł"; 
}
