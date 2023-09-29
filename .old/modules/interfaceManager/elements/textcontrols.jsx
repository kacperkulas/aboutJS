element.defaults = [""]
element.controlFlow = ["text1"]

var textControls = window.controls.add("group", undefined, {name: "textControls"}); 
    textControls.preferredSize.width = 452; 
    textControls.preferredSize.height = 30; 
    textControls.orientation = "row"; 
    textControls.alignChildren = ["right","bottom"]; 
    textControls.spacing = 10; 
    textControls.margins = 0; 
    textControls.alignment = ["right","center"]; 

var text1 = textControls.add('edittext {properties: {name: "textEdit1", enterKeySignalsOnChange: true}}'); 
    text1.preferredSize.width = 450; 
    text1.text = element.parameters[0];

    element.endpoints.inputText = textEdit1.text;
    element.label = "textlabel";

    textEdit1.onChange = function(){
        element.endpoints.inputText = textEdit1.text;
        //TODO przełącz do następnego elementu
        //TODO globalne callbacki do importu przez poszczególne elementy
    }