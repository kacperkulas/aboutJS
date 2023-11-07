module.exports.get = function(){
    return "test"
};

module.exports.set = function(content){

};

module.exports.ui = new Object.EMPTY("UIComponent data");
module.exports.ui.type = "custom"
module.exports.ui.label = "Gazeta"
module.exports.ui.constructor = function customconstructor(data) {

    /*
    Code for Import https://scriptui.joonas.me — (Triple click to select): 
    {"activeId":22,"items":{"item-0":{"id":0,"type":"Dialog","parentId":false,"style":{"enabled":true,"varName":null,"windowType":"Dialog","creationProps":{"su1PanelCoordinates":false,"maximizeButton":false,"minimizeButton":false,"independent":false,"closeButton":true,"borderless":false,"resizeable":false},"text":"Dialog","preferredSize":[0,0],"margins":16,"orientation":"column","spacing":10,"alignChildren":["fill","center"]}},"item-1":{"id":1,"type":"Group","parentId":0,"style":{"enabled":true,"varName":null,"preferredSize":[320,0],"margins":0,"orientation":"row","spacing":10,"alignChildren":["left","center"],"alignment":null}},"item-2":{"id":2,"type":"Group","parentId":1,"style":{"enabled":true,"varName":null,"preferredSize":[70,0],"margins":0,"orientation":"column","spacing":10,"alignChildren":["right","top"],"alignment":null}},"item-3":{"id":3,"type":"Group","parentId":1,"style":{"enabled":true,"varName":null,"preferredSize":[250,0],"margins":0,"orientation":"column","spacing":0,"alignChildren":["fill","center"],"alignment":null}},"item-4":{"id":4,"type":"StaticText","parentId":2,"style":{"enabled":true,"varName":null,"creationProps":{"truncate":"none","multiline":false,"scrolling":false},"softWrap":false,"text":"Gazeta","justify":"left","preferredSize":[0,0],"alignment":null,"helpTip":null}},"item-5":{"id":5,"type":"StaticText","parentId":2,"style":{"enabled":true,"varName":null,"creationProps":{"truncate":"none","multiline":false,"scrolling":false},"softWrap":false,"text":"Daty/Wydanie","justify":"left","preferredSize":[0,0],"alignment":null,"helpTip":null}},"item-6":{"id":6,"type":"EditText","parentId":3,"style":{"enabled":true,"varName":null,"creationProps":{"noecho":false,"readonly":false,"multiline":false,"scrollable":false,"borderless":false,"enterKeySignalsOnChange":false},"softWrap":false,"text":"ECD_NAZWAGAZETY_2023_1","justify":"left","preferredSize":[0,0],"alignment":null,"helpTip":null}},"item-8":{"id":8,"type":"Group","parentId":3,"style":{"enabled":true,"varName":null,"preferredSize":[0,0],"margins":0,"orientation":"row","spacing":3,"alignChildren":["center","fill"],"alignment":null}},"item-9":{"id":9,"type":"EditText","parentId":8,"style":{"enabled":true,"varName":"dataStart","creationProps":{"noecho":false,"readonly":false,"multiline":false,"scrollable":false,"borderless":false,"enterKeySignalsOnChange":false},"softWrap":false,"text":"01.01.23","justify":"center","preferredSize":[70,0],"alignment":null,"helpTip":null}},"item-10":{"id":10,"type":"StaticText","parentId":8,"style":{"enabled":true,"varName":null,"creationProps":{"truncate":"none","multiline":false,"scrolling":false},"softWrap":false,"text":"-","justify":"left","preferredSize":[0,0],"alignment":null,"helpTip":null}},"item-11":{"id":11,"type":"EditText","parentId":8,"style":{"enabled":true,"varName":"dataKoniec","creationProps":{"noecho":false,"readonly":false,"multiline":false,"scrollable":false,"borderless":false,"enterKeySignalsOnChange":false},"softWrap":false,"text":"01.01.23","justify":"center","preferredSize":[70,0],"alignment":null,"helpTip":null}},"item-12":{"id":12,"type":"StaticText","parentId":8,"style":{"enabled":true,"varName":null,"creationProps":{"truncate":"none","multiline":false,"scrolling":false},"softWrap":false,"text":" ","justify":"left","preferredSize":[10,0],"alignment":null,"helpTip":null}},"item-13":{"id":13,"type":"EditText","parentId":8,"style":{"enabled":true,"varName":"nrWydania","creationProps":{"noecho":false,"readonly":false,"multiline":false,"scrollable":false,"borderless":false,"enterKeySignalsOnChange":false},"softWrap":false,"text":"99","justify":"center","preferredSize":[30,0],"alignment":null,"helpTip":null}},"item-14":{"id":14,"type":"StaticText","parentId":8,"style":{"enabled":true,"varName":null,"creationProps":{"truncate":"none","multiline":false,"scrolling":false},"softWrap":false,"text":"/","justify":"left","preferredSize":[0,0],"alignment":null,"helpTip":null}},"item-15":{"id":15,"type":"EditText","parentId":8,"style":{"enabled":true,"varName":"rokWydania","creationProps":{"noecho":false,"readonly":false,"multiline":false,"scrollable":false,"borderless":false,"enterKeySignalsOnChange":false},"softWrap":false,"text":"2023","justify":"center","preferredSize":[40,0],"alignment":null,"helpTip":null}},"item-16":{"id":16,"type":"StaticText","parentId":2,"style":{"enabled":true,"varName":null,"creationProps":{"truncate":"none","multiline":false,"scrolling":false},"softWrap":false,"text":"Lokalizacja","justify":"left","preferredSize":[0,0],"alignment":null,"helpTip":null}},"item-17":{"id":17,"type":"Group","parentId":3,"style":{"enabled":true,"varName":null,"preferredSize":[0,0],"margins":0,"orientation":"row","spacing":10,"alignChildren":["left","center"],"alignment":null}},"item-18":{"id":18,"type":"EditText","parentId":17,"style":{"enabled":true,"varName":"fileLocation","creationProps":{"noecho":false,"readonly":true,"multiline":false,"scrollable":false,"borderless":false,"enterKeySignalsOnChange":false},"softWrap":false,"text":"/NAZWAGAZETY/2023-1","justify":"left","preferredSize":[170,0],"alignment":null,"helpTip":null}},"item-19":{"id":19,"type":"Button","parentId":17,"style":{"enabled":true,"varName":"btn_changeFileLocation","text":"Zmień","justify":"center","preferredSize":[0,0],"alignment":null,"helpTip":null}},"item-20":{"id":20,"type":"Group","parentId":0,"style":{"enabled":true,"varName":null,"preferredSize":[320,0],"margins":0,"orientation":"row","spacing":10,"alignChildren":["center","center"],"alignment":null}},"item-21":{"id":21,"type":"Divider","parentId":0,"style":{"enabled":true,"varName":null}},"item-22":{"id":22,"type":"Checkbox","parentId":20,"style":{"enabled":true,"varName":"b_personalizowana","text":"Personalizowana","preferredSize":[0,0],"alignment":null,"helpTip":null,"checked":true}},"item-24":{"id":24,"type":"DropDownList","parentId":20,"style":{"enabled":true,"varName":"stylCenDDL","text":"DropDownList","listItems":"Ramka, Duże","preferredSize":[100,0],"alignment":null,"selection":0,"helpTip":null}},"item-25":{"id":25,"type":"StaticText","parentId":20,"style":{"enabled":true,"varName":null,"creationProps":{"truncate":"none","multiline":false,"scrolling":false},"softWrap":false,"text":"Zestaw styli","justify":"left","preferredSize":[0,0],"alignment":null,"helpTip":null}},"item-26":{"id":26,"type":"StaticText","parentId":20,"style":{"enabled":true,"varName":null,"creationProps":{"truncate":"none","multiline":false,"scrolling":false},"softWrap":false,"text":" ","justify":"left","preferredSize":[0,0],"alignment":null,"helpTip":null}},"item-27":{"id":27,"type":"Divider","parentId":0,"style":{"enabled":true,"varName":null}},"item-28":{"id":28,"type":"Button","parentId":29,"style":{"enabled":true,"varName":"btn_exportPrev","text":"Eksportuj Podgląd","justify":"center","preferredSize":[0,0],"alignment":null,"helpTip":null}},"item-29":{"id":29,"type":"Group","parentId":0,"style":{"enabled":true,"varName":null,"preferredSize":[0,0],"margins":0,"orientation":"row","spacing":7,"alignChildren":["center","fill"],"alignment":null}},"item-30":{"id":30,"type":"Button","parentId":29,"style":{"enabled":true,"varName":"btn_exportFinal","text":"Eksportuj Finalny","justify":"center","preferredSize":[0,0],"alignment":null,"helpTip":null}},"item-31":{"id":31,"type":"StaticText","parentId":29,"style":{"enabled":true,"varName":null,"creationProps":{"truncate":"none","multiline":false,"scrolling":false},"softWrap":false,"text":"Nr: ","justify":"center","preferredSize":[0,0],"alignment":null,"helpTip":null}},"item-32":{"id":32,"type":"Divider","parentId":29,"style":{"enabled":true,"varName":null}},"item-33":{"id":33,"type":"EditText","parentId":29,"style":{"enabled":true,"varName":"previewNumber","creationProps":{"noecho":false,"readonly":true,"multiline":false,"scrollable":false,"borderless":false,"enterKeySignalsOnChange":false},"softWrap":false,"text":"0","justify":"center","preferredSize":[20,0],"alignment":null,"helpTip":null}}},"order":[0,1,2,4,5,16,3,6,8,9,10,11,12,13,14,15,17,18,19,21,20,22,26,25,24,27,29,28,31,33,32,30],"settings":{"importJSON":true,"indentSize":false,"cepExport":false,"includeCSSJS":true,"showDialog":false,"functionWrapper":true,"afterEffectsDockable":false,"itemReferenceList":"var"}}
    */ 

    var group0 = this.add("group", undefined, {name: "group0"}); 
        group0.orientation = "column"; 
    
  
    // GROUP1
    // ======
    var group1 = group0.add("group", undefined, {name: "group1"}); 
        group1.preferredSize.width = 320; 
        group1.orientation = "row"; 
        group1.alignChildren = ["left","center"]; 
        group1.spacing = 10; 
        group1.margins = 5; 
  
    // GROUP2
    // ======
    var group2 = group1.add("group", undefined, {name: "group2"}); 
        group2.preferredSize.width = 70; 
        group2.orientation = "column"; 
        group2.alignChildren = ["right","top"]; 
        group2.spacing = 10; 
        group2.margins = 0; 
  
    var statictext1 = group2.add("statictext", undefined, undefined, {name: "statictext1"}); 
        statictext1.text = "Gazeta"; 
  
    var statictext2 = group2.add("statictext", undefined, undefined, {name: "statictext2"}); 
        statictext2.text = "Daty/Wydanie"; 
  
    var statictext3 = group2.add("statictext", undefined, undefined, {name: "statictext3"}); 
        statictext3.text = "Lokalizacja"; 
  
    // GROUP3
    // ======
    var group3 = group1.add("group", undefined, {name: "group3"}); 
        group3.preferredSize.width = 250; 
        group3.orientation = "column"; 
        group3.alignChildren = ["fill","center"]; 
        group3.spacing = 3; 
        group3.margins = 0; 
  
    var edittext1 = group3.add('edittext {properties: {name: "edittext1"}}'); 
        edittext1.text = data; 
  
    // GROUP4
    // ======
    var group4 = group3.add("group", undefined, {name: "group4"}); 
        group4.orientation = "row"; 
        group4.alignChildren = ["center","fill"]; 
        group4.spacing = 3; 
        group4.margins = 0; 
  
    var dataStart = group4.add('edittext {justify: "center", properties: {name: "dataStart"}}'); 
        dataStart.text = "01.01.23"; 
        dataStart.preferredSize.width = 70; 
  
    var statictext4 = group4.add("statictext", undefined, undefined, {name: "statictext4"}); 
        statictext4.text = "-"; 
  
    var dataKoniec = group4.add('edittext {justify: "center", properties: {name: "dataKoniec"}}'); 
        dataKoniec.text = "01.01.23"; 
        dataKoniec.preferredSize.width = 70; 
  
    var statictext5 = group4.add("statictext", undefined, undefined, {name: "statictext5"}); 
        statictext5.text = " "; 
        statictext5.preferredSize.width = 10; 
  
    var nrWydania = group4.add('edittext {justify: "center", properties: {name: "nrWydania"}}'); 
        nrWydania.text = "99"; 
        nrWydania.preferredSize.width = 30; 
  
    var statictext6 = group4.add("statictext", undefined, undefined, {name: "statictext6"}); 
        statictext6.text = "/"; 
  
    var rokWydania = group4.add('edittext {justify: "center", properties: {name: "rokWydania"}}'); 
        rokWydania.text = "2023"; 
        rokWydania.preferredSize.width = 40; 
  
    // GROUP5
    // ======
    var group5 = group3.add("group", undefined, {name: "group5"}); 
        group5.orientation = "row"; 
        group5.alignChildren = ["left","center"]; 
        group5.spacing = 10; 
        group5.margins = 0; 
  
    var fileLocation = group5.add('edittext {properties: {name: "fileLocation", readonly: true}}'); 
        fileLocation.text = "/NAZWAGAZETY/2023-1"; 
        fileLocation.preferredSize.width = 170; 
  
    var btn_changeFileLocation = group5.add("button", undefined, undefined, {name: "btn_changeFileLocation"}); 
        btn_changeFileLocation.text = "Zmień"; 
  
    // DIALOG
    // ======
    var divider1 = group0.add("panel", undefined, undefined, {name: "divider1"}); 
        divider1.alignment = "fill"; 
  
    // GROUP6
    // ======
    var group6 = group0.add("group", undefined, {name: "group6"}); 
        group6.preferredSize.width = 320; 
        group6.orientation = "row"; 
        group6.alignChildren = ["center","center"]; 
        group6.spacing = 10; 
        group6.margins = 0; 
  
    var b_personalizowana = group6.add("checkbox", undefined, undefined, {name: "b_personalizowana"}); 
        b_personalizowana.text = "Personalizowana"; 
        b_personalizowana.value = true; 
  
    var statictext7 = group6.add("statictext", undefined, undefined, {name: "statictext7"}); 
        statictext7.text = " "; 
  
    var statictext8 = group6.add("statictext", undefined, undefined, {name: "statictext8"}); 
        statictext8.text = "Zestaw styli"; 
  
    var stylCenDDL_array = ["Ramka","Duże"]; 
    var stylCenDDL = group6.add("dropdownlist", undefined, undefined, {name: "stylCenDDL", items: stylCenDDL_array}); 
        stylCenDDL.selection = 0; 
        stylCenDDL.preferredSize.width = 100; 
  
    // group1
    // ======
    var divider2 = group0.add("panel", undefined, undefined, {name: "divider2"}); 
        divider2.alignment = "fill"; 
  
    // GROUP7
    // ======
    var group7 = group0.add("group", undefined, {name: "group7"}); 
        group7.orientation = "row"; 
        group7.alignChildren = ["center","fill"]; 
        group7.spacing = 7; 
        group7.margins = 0; 
  
    var btn_exportPrev = group7.add("button", undefined, undefined, {name: "btn_exportPrev"}); 
        btn_exportPrev.text = "Eksportuj Podgląd"; 
  
    var statictext9 = group7.add("statictext", undefined, undefined, {name: "statictext9"}); 
        statictext9.text = "Nr: "; 
        statictext9.justify = "center"; 
  
    var previewNumber = group7.add('edittext {justify: "center", properties: {name: "previewNumber", readonly: true}}'); 
        previewNumber.text = "0"; 
        previewNumber.preferredSize.width = 20; 
  
    var divider3 = group7.add("panel", undefined, undefined, {name: "divider3"}); 
        divider3.alignment = "fill"; 
  
    var btn_exportFinal = group7.add("button", undefined, undefined, {name: "btn_exportFinal"}); 
        btn_exportFinal.text = "Eksportuj Finalny"; 

          // ITEM REFERENCE LIST ( Info: http://jongware.mit.edu/Sui/index_1.html ) 
  this.items = { 
    dataStart: dataStart, // edittext
    dataKoniec: dataKoniec, // edittext
    nrWydania: nrWydania, // edittext
    rokWydania: rokWydania, // edittext
    fileLocation: fileLocation, // edittext
    btn_changeFileLocation: btn_changeFileLocation, // button
    b_personalizowana: b_personalizowana, // checkbox
    stylCenDDL: stylCenDDL, // dropdownlist
    btn_exportPrev: btn_exportPrev, // button
    previewNumber: previewNumber, // edittext
    btn_exportFinal: btn_exportFinal // button
  };

  this.results = [dataStart.text, dataKoniec.text, nrWydania.text, rokWydania.text, fileLocation.text, b_personalizowana.value, stylCenDDL.selection, previewNumber.text];

  
    
    return group1;
  
  };


//////////////////////////////////////
