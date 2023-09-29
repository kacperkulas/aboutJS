//@targetengine "aboutJS";
var window = new Window("dialog"); 
window.text = "PageItem editor | aboutJS"; 
window.orientation = "column"; 
window.alignChildren = ["center","top"]; 
window.spacing = 10; 
window.margins = 16; 

var container = window.add("panel", undefined, undefined, {name: "container"}); 
container.text = "ECDCenowka"
container.orientation = "column"; 
container.alignChildren = ["left","top"]; 
container.spacing = 10; 
container.margins = 10; 

window.onClose = function(){
    var results = container.children.map(function(e,i,t){
        return e.text;
    });
    return results
};
var controlsGroup_0 = aboutJS.modules.editor.currentWindow.container.add("group", undefined, {name: "controlsGroup_0"}); 
controlsGroup_0.orientation = "row"; 
controlsGroup_0.alignChildren = ["left","center"]; 
controlsGroup_0.spacing = 10; 
controlsGroup_0.margins = 0;

var label_0 = controlsGroup_0.add("statictext", undefined, undefined, {name: "label_0"}); 
    label_0.text = "Cena"; 
    label_0.preferredSize.width = 50; 
    label_0.justify = "center"; 
    
var control_0 = controlsGroup_0.add("edittext {properties: {name: "control_0", multiline: false}}"); 
    control_0.preferredSize.width = 250; 
    control_0.alignment = ["left","fill"];
    control_0.text = "/0,00 0,00 kg";

var controlsGroup_1 = aboutJS.modules.editor.currentWindow.container.add("group", undefined, {name: "controlsGroup_1"}); 
controlsGroup_1.orientation = "row"; 
controlsGroup_1.alignChildren = ["left","center"]; 
controlsGroup_1.spacing = 10; 
controlsGroup_1.margins = 0;

var label_1 = controlsGroup_1.add("statictext", undefined, undefined, {name: "label_1"}); 
    label_1.text = "Opis"; 
    label_1.preferredSize.width = 50; 
    label_1.justify = "center"; 

var control_1 = controlsGroup_1.add("edittext {properties: {name: "control_1", multiline: true}}"); 
    control_1.preferredSize.width = 250; 
    control_1.preferredSize.height = 70; 
    control_1.alignment = ["left","fill"];
    control_1.text = "Producent\nnazwa\nopis";

var controlsGroup_2 = aboutJS.modules.editor.currentWindow.container.add("group", undefined, {name: "controlsGroup_2"}); 
controlsGroup_2.orientation = "row"; 
controlsGroup_2.alignChildren = ["left","center"]; 
controlsGroup_2.spacing = 10; 
controlsGroup_2.margins = 0;

var label_2 = controlsGroup_2.add("statictext", undefined, undefined, {name: "label_2"}); 
    label_2.text = "Uwagi"; 
    label_2.preferredSize.width = 50; 
    label_2.justify = "center"; 
    
var control_2 = controlsGroup_2.add("edittext {properties: {name: "control_2", multiline: false}}"); 
    control_2.preferredSize.width = 250; 
    control_2.alignment = ["left","fill"];
    control_2.text = "uwagi";

return window;