//var formats = require.local("./formats.json");
var Geometry = require.local("geometry");
// function load(from){
//     var _file = File(from);
//     if(_file.exists == false){
//         throw ReferenceError("Could not read from " + from + "\nThe file does not exist.");
//     };
//     var _format = _file.fullName.split(".").pop();
    
    
// }

function selectByBounds(pageitem){
    var selectionMask = new Geometry(pageitem),
    selection = [],
    pageitems = app.activeWindow.activeSpread.pageItems.everyItem().getElements();

    pageitems.forEach(function(item){
        if(selectionMask.contains(item) && item !== pageitem && item.itemLayer.visible == true){
            selection.push(item);
        }else{
            return
        }
    });

    return app.select(selection);
}