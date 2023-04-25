
/*
Code for Import https://scriptui.joonas.me — (Triple click to select): 
{"activeId":0,"items":{"item-0":{"id":0,"type":"Dialog","parentId":false,"style":{"enabled":true,"varName":null,"windowType":"Dialog","creationProps":{"su1PanelCoordinates":false,"maximizeButton":false,"minimizeButton":false,"independent":false,"closeButton":true,"borderless":false,"resizeable":false},"text":"Skróty klawiszowe","preferredSize":[0,0],"margins":16,"orientation":"column","spacing":10,"alignChildren":["center","top"]}},"item-1":{"id":1,"type":"DropDownList","parentId":0,"style":{"enabled":true,"varName":"scriptsDDList","text":"DropDownList","listItems":"Item 1, -, Item 2","preferredSize":[285,0],"alignment":null,"selection":0,"helpTip":null}},"item-2":{"id":2,"type":"Group","parentId":0,"style":{"enabled":true,"varName":null,"preferredSize":[0,0],"margins":0,"orientation":"row","spacing":21,"alignChildren":["left","center"],"alignment":null}},"item-3":{"id":3,"type":"Checkbox","parentId":2,"style":{"enabled":true,"varName":"ctrlCheck","text":"Ctrl/Cmd","preferredSize":[0,0],"alignment":null,"helpTip":null}},"item-4":{"id":4,"type":"Checkbox","parentId":2,"style":{"enabled":true,"varName":"shiftCheck","text":"Shift","preferredSize":[0,0],"alignment":null,"helpTip":null}},"item-5":{"id":5,"type":"Checkbox","parentId":2,"style":{"enabled":true,"varName":"altCheck","text":"Alt","preferredSize":[0,0],"alignment":null,"helpTip":null}},"item-6":{"id":6,"type":"EditText","parentId":2,"style":{"enabled":true,"varName":"keyText","creationProps":{"noecho":false,"readonly":false,"multiline":false,"scrollable":false,"borderless":false,"enterKeySignalsOnChange":false},"softWrap":false,"text":"A","justify":"center","preferredSize":[51,0],"alignment":null,"helpTip":null}},"item-7":{"id":7,"type":"Group","parentId":0,"style":{"enabled":true,"varName":null,"preferredSize":[0,0],"margins":0,"orientation":"row","spacing":10,"alignChildren":["left","center"],"alignment":null}},"item-8":{"id":8,"type":"Button","parentId":7,"style":{"enabled":true,"varName":"configClearBtn","text":"Usuń","justify":"center","preferredSize":[0,0],"alignment":null,"helpTip":null}},"item-9":{"id":9,"type":"Button","parentId":7,"style":{"enabled":true,"varName":"configWriteButton","text":"Zapisz","justify":"center","preferredSize":[0,0],"alignment":null,"helpTip":null}}},"order":[0,1,2,3,4,5,6,7,8,9],"settings":{"importJSON":true,"indentSize":false,"cepExport":false,"includeCSSJS":true,"showDialog":true,"functionWrapper":false,"afterEffectsDockable":false,"itemReferenceList":"None"}}
*/ 

// DIALOG
// ======
var dialog = new Window("dialog"); 
    dialog.text = "Skróty klawiszowe"; 
    dialog.orientation = "column"; 
    dialog.alignChildren = ["center","top"]; 
    dialog.spacing = 10; 
    dialog.margins = 16; 

var scriptsDDList_array = ["Item 1","-","Item 2"]; 
var scriptsDDList = dialog.add("dropdownlist", undefined, undefined, {name: "scriptsDDList", items: scriptsDDList_array}); 
    scriptsDDList.selection = 0; 
    scriptsDDList.preferredSize.width = 285; 

// GROUP1
// ======
var group1 = dialog.add("group", undefined, {name: "group1"}); 
    group1.orientation = "row"; 
    group1.alignChildren = ["left","center"]; 
    group1.spacing = 21; 
    group1.margins = 0; 

var ctrlCheck = group1.add("checkbox", undefined, undefined, {name: "ctrlCheck"}); 
    ctrlCheck.text = "Ctrl/Cmd"; 

var shiftCheck = group1.add("checkbox", undefined, undefined, {name: "shiftCheck"}); 
    shiftCheck.text = "Shift"; 

var altCheck = group1.add("checkbox", undefined, undefined, {name: "altCheck"}); 
    altCheck.text = "Alt"; 

var keyText = group1.add('edittext {justify: "center", properties: {name: "keyText"}}'); 
    keyText.text = "A"; 
    keyText.preferredSize.width = 51; 

// GROUP2
// ======
var group2 = dialog.add("group", undefined, {name: "group2"}); 
    group2.orientation = "row"; 
    group2.alignChildren = ["left","center"]; 
    group2.spacing = 10; 
    group2.margins = 0; 

var configClearBtn = group2.add("button", undefined, undefined, {name: "configClearBtn"}); 
    configClearBtn.text = "Usuń"; 

var configWriteButton = group2.add("button", undefined, undefined, {name: "configWriteButton"}); 
    configWriteButton.text = "Zapisz"; 

function _defaultValues(){
    ctrlCheck = false;
    shiftCheck = false;
    altCheck = false;
    keyText.text = "";
};

function _getScripts(){
    var scriptsArray = [];
    for(s in aboutScript.scripts.cache){
        if(Object.prototype.hasOwnProperty.call(aboutScript.scripts.cache, s)){
           scriptsArray.push(s);
        };
    }
    return scriptsArray;
}

scriptsDDList.onChange = function(){
    var _cS = scriptsDDList.selection.text;
    if(!(_cS in aboutScript.config.scripts)){
        return _defaultValues();
    };
    var _conf = aboutScript.config.scripts[_cS];
    shiftCheck = _conf.shiftKey;
    ctrlCheck = _conf.ctrlKey;
    altCheck = _conf.altKey;
    keyText = _conf.keyName;
};

configClearBtn.onClick = function(){
    var _cS = scriptsDDList.selection.text;
    if(_cS in aboutScript.config.scripts){
        aboutScript.config.scripts[_cS] = undefined;
        return _defaultValues();
    };
    
}





