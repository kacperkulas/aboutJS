var module_layerName = "moduły"; //nazwa warstwy określającej layout modułowy;

//var formats = require.local("./formats.json");
var Geometry = require.local("geometry");
// function load(from){
//     var _file = File(from);
//     if(_file.exists == false){
//         throw ReferenceError("Could not read from " + from + "\nThe file does not exist.");
//     };
//     var _format = _file.fullName.split(".").pop();


// }

function selectByBounds(pageitem) {
    var selectionMask = new Geometry(pageitem),
        selection = [],
        pageitems = app.activeWindow.activeSpread.pageItems.everyItem().getElements();

    pageitems.forEach(function (item) {
        if (selectionMask.contains(item) && item !== pageitem && item.itemLayer.visible == true) {
            selection.push(item);
        } else {
            return
        }
    });

    return app.select(selection);
}


function selectByCoordinates(coordinates) {
    var selectionMask = new Geometry(coordinates.slice()),
        selection = [],
        pageitems = app.activeWindow.activeSpread.pageItems.everyItem().getElements();

    pageitems.forEach(function (item) {
        if (selectionMask.contains(item) && item.itemLayer.visible == true) {
            selection.push(item);
        } else {
            return
        }
    });

    return app.select(selection);
}

function getMasterPageLayout(page){
    var _page = page || app.activeWindow.activePage;
    var moduleLayer = app.activeDocument.layers.itemByName(module_layerName);
    var layoutItems = _page.masterPageItems.whose(function(item){
        return item.itemLayer == moduleLayer;
    });
    if(layoutItems.length == 0){
        return null;
    }else{
        return layoutItems.get("geometricBounds").sort(Geometry.topleftComparator);
    }
}

function getPageItemsByCoordinates(coords, page){
    if(!!coords == false){
        return null;
    }
    var coordinates = new Geometry(coords);
    var _page = page || app.activeWindow.activePage;
    var allItems;
    if(_page.pageItems.count()>0){
        allItems = _page.pageItems.everyItem().getElements();
    }else{
        return null
    }
    var sortedItems = allItems.whose(function(item){
        return (coordinates.contains(item) == true && item.itemLayer.visible == true)
    })
    if(sortedItems.length == 0){
        return null
    }else{
        return sortedItems
    };    
}

function groupByModule() {
   var pages = app.activeDocument.pages.everyItem().getElements();
   var modules = [];

   pages.forEach(function(page){
    $.writeln(page.documentOffset+1);
    var pageLayoutGeometry = getMasterPageLayout(page);
    if(pageLayoutGeometry == null){
        return
    }
    var pageItemsByModule = pageLayoutGeometry.map(function(moduleField){
        return getPageItemsByCoordinates(moduleField, page);
    })
    pageItemsByModule.forEach(function(moduleContents, moduleNumber){
        $.writeln(moduleContents);
        var moduleName = "modul_"+(moduleNumber+1)+"-"+(page.documentOffset+1);
        if(moduleContents == null || moduleContents.length == 1){
            return
        }else{
            var currentModule = app.activeDocument.groups.add(moduleContents, app.activeDocument.layers.itemByName(module_layerName), LocationOptions.AT_END, undefined, {name: moduleName});
            modules.push(currentModule);
            $.writeln(moduleName);
        }
    });
   });
   return modules;
}

function ungroupModules(){
    app.activeDocument.groups.everyItem().getElements().forEach(function(group){
        if(group.name.indexOf("modul")!=-1){
            group.ungroup();
        }else{
            return
        }
    })
}

function getEmptyLayoutFields(){
    var emptyModules = [];
    app.activeDocument.pages.everyItem().getElements().forEach(function(page){
        var pageLayout = getMasterPageLayout(page);
        if(pageLayout == null){
            return
        }
        pageLayout.forEach(function(layoutField, fieldIndex){
            var thisName = [fieldIndex+1,"/",page.documentOffset+1].join("");
            //$.writeln(thisName);
            if(getPageItemsByCoordinates(layoutField, page) == null){
                emptyModules.push(thisName);
            }
        })
    })
    if(emptyModules.length == 0){
        return null
    }else{
        return emptyModules
    }
}