//@targetengine "aboutJS";

function nameObject(){
   if(app.activeDocument.selection.length == 0){
    return;
   };
   
    if(typeof app.activeDocument.selection[0].name === "undefined"){
        var cName = "";
    }else{
        var cName = app.activeDocument.selection[0].name;
    }
    
    var _name = prompt("Nazwa obiektu",cName);
    if(_name == null){return};

    app.activeDocument.selection.forEach(function(e,i,t){
        // if(app.activeDocument.selection.length == 1){
            e.name = _name;
            return;
    //     };

    //     e.name = _name+"_"+i;
     });

    // return;
};

app.doScript(nameObject, ScriptLanguage.JAVASCRIPT, undefined, UndoModes.ENTIRE_SCRIPT, "Nazwij Obiekty");