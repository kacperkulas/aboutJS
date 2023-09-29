aboutJS.require("polyfills");

module.exports.uiLabels = [
    "Cena",
    "Opis",
    "Uwagi"
];

module.exports.uiControls = [
    "singleline",
    "multiline",
    "singleline"
];

module.exports.uiInputModifiers = [
    displayCena,
    null,
    null
];

module.exports.uiOutputModifiers = [
    formatCena,
    formatOpis,
    null
];


// module.exports.functions = [

// ];

module.exports.library = "eurocash_pageitems.indl"


function isUnit(string) {
    var units = "kg,g,ml,l,tb,szt,";
    return !!(units.match(RegExp(string, "i")));
};

function isCena(string){
    var test = Number(string.replace(",", "."));
    return !!(test);
};

function isCenaOd(string){
   if(string.indexOf("/")!=-1){
    if(isCena(string.replace("/", ""))){
        return true;
    }
   }
   return false;
};



function getTextValues(pageitem) {
    var data = pageitem.textFrames.everyItem().getElements();
    var texts = data.map(function (e, i, t) {
        return e.contents;
    });
    return texts;
};

function formatCena(string) {
    var array = string.split(" ");
    var od = netto = brutto = unit = "";
    array.forEach(function(e,i,t){
        if(isCenaOd(e)){
            od = "od ";
            netto = e.replace(".", ",").replace("/", "");
        };
        if(isCena(e)){
            if(netto == ""){
                netto = e.replace(".", ",");
            }else{
                brutto = e.replace(".", ",");
            }
        };
        if(isUnit(e)){
            unit = "/"+e;
        };
    });

    if(netto == ""){
        netto = "0,00";
    };

    if(brutto == ""){
        if(netto != ""){
            brutto = netto;
        }else{
            brutto = "0,00";
        }        
    };

    var result = [od, "\x03", netto, "\n", brutto, " brutto", unit].join("")


    return result
};

function displayCena(string) {
    var _string = string.replace("\n", " ").replace(/ brutto\/| brutto/gmi, "").replace("od \x03", "/").replace("\x03", "");
    return _string;
};

function formatOpis(string) {
    var _string = string.replace("\r", "\n").replace("\n]", "\n\u0072\u00f3\u017c\u006e\u0065\u0020\u0072\u006f\u0064\u007a\u0061\u006a\u0065").replace("]", "\n\u0072\u00f3\u017c\u006e\u0065\u0020\u0072\u006f\u0064\u007a\u0061\u006a\u0065");
    var result = _string.split("\n");
    if (result.length < 3) {
        var gramatura = result[1].match(/\d+ .+$/);
        result[1] = result[1].replace(gramatura, "");
        result.push(gramatura);
    }
    return result.join("\n");
}

function displayOpis(string){
    return string.toSource().replace("(new String(\"", "").replace("\"))","");
};

function setTextValues(pageitem, values) {
    pageitem.textFrames.everyItem().getElements().forEach(function (e, i, t) {
        e.contents = values[i];
    })
};
// this.dialog.show();
///3,20 4,45 /kg

// var UserInterface = (function () {

//     // WINDOW
//     // ======
//     var window = new Window("dialog"); 
//         window.text = "PageItem editor | aboutJS"; 
//         window.orientation = "column"; 
//         window.alignChildren = ["center","top"]; 
//         window.spacing = 10; 
//         window.margins = 16; 
  
//     // CONTAINER
//     // =========
//     var container = window.add("panel", undefined, undefined, {name: "container"}); 
//         container.text = "ECDCenowka_"; 
//         container.orientation = "column"; 
//         container.alignChildren = ["left","top"]; 
//         container.spacing = 10; 
//         container.margins = 10; 
  
//     // CONTROLSGROUP_0
//     // ===============
//     var controlsGroup_0 = container.add("group", undefined, {name: "controlsGroup_0"}); 
//         controlsGroup_0.orientation = "row"; 
//         controlsGroup_0.alignChildren = ["left","center"]; 
//         controlsGroup_0.spacing = 10; 
//         controlsGroup_0.margins = 0; 
  
//     var label_0 = controlsGroup_0.add("statictext", undefined, undefined, {name: "label_0"}); 
//         label_0.text = "Cena"; 
//         label_0.preferredSize.width = 50; 
//         label_0.justify = "center"; 
  
//     var control_0 = controlsGroup_0.add('edittext {properties: {name: "control_0", multiline: true}}'); 
//         control_0.preferredSize.width = 250; 
//         control_0.alignment = ["left","fill"]; 
  
//     // CONTROLSGROUP_1
//     // ===============
//     var controlsGroup_1 = container.add("group", undefined, {name: "controlsGroup_1"}); 
//         controlsGroup_1.orientation = "row"; 
//         controlsGroup_1.alignChildren = ["left","top"]; 
//         controlsGroup_1.spacing = 10; 
//         controlsGroup_1.margins = 0; 
  
//     var label_1 = controlsGroup_1.add("statictext", undefined, undefined, {name: "label_1"}); 
//         label_1.text = "Opis"; 
//         label_1.preferredSize.width = 50; 
//         label_1.justify = "center"; 
  
//     var control_1 = controlsGroup_1.add('edittext {properties: {name: "control_1", multiline: true, enterKeySignalsOnChange: true}}'); 
//         control_1.preferredSize.width = 250; 
//         control_1.preferredSize.height = 70; 
  
//     // CONTROLSGROUP_2
//     // ===============
//     var controlsGroup_2 = container.add("group", undefined, {name: "controlsGroup_2"}); 
//         controlsGroup_2.orientation = "row"; 
//         controlsGroup_2.alignChildren = ["left","center"]; 
//         controlsGroup_2.spacing = 10; 
//         controlsGroup_2.margins = 0; 
  
//     var label_2 = controlsGroup_2.add("statictext", undefined, undefined, {name: "label_2"}); 
//         label_2.text = "Uwagi"; 
//         label_2.preferredSize.width = 50; 
//         label_2.justify = "center"; 
  
//     var control_2 = controlsGroup_2.add('edittext {properties: {name: "control_2", multiline: true, enterKeySignalsOnChange: true}}'); 
//         control_2.preferredSize.width = 250; 
//         control_2.alignment = ["left","fill"]; 

    
  
//     // ITEM REFERENCE LIST ( Info: http://jongware.mit.edu/Sui/index_1.html ) 
//     window.items = { 
//       window: window, // dialog
//       container: window.container, // panel
//       controlsGroup_0: window.container.controlsGroup_0, // group
//       label_0: window.container.controlsGroup_0.label_0, // statictext
//       control_0: window.container.controlsGroup_0.control_0, // edittext
//       controlsGroup_1: window.container.controlsGroup_1, // group
//       label_1: window.container.controlsGroup_1.label_1, // statictext
//       control_1: window.container.controlsGroup_1.control_1, // edittext
//       controlsGroup_2: window.container.controlsGroup_2, // group
//       label_2: window.container.controlsGroup_2.label_2, // statictext
//       control_2: window.container.controlsGroup_2.control_2 // edittext
//     };
//     window.itemsArray = [window, container, controlsGroup_0, label_0, control_0, controlsGroup_1, label_1, control_1, controlsGroup_2, label_2, control_2];
  
//     return window;
  
//   }());