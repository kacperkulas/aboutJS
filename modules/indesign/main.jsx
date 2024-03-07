var ad = app.activeDocument,
    aw = app.activeWindow,
    ap = aw.activePage,
    al = ad.activeLayer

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

function getMasterPageLayout(page) {
    var _page = page || app.activeWindow.activePage;
    var moduleLayer = app.activeDocument.layers.itemByName(module_layerName);
    var layoutItems = _page.masterPageItems.whose(function (item) {
        return item.itemLayer == moduleLayer;
    });
    if (layoutItems.length == 0) {
        return null;
    } else {
        return layoutItems.get("geometricBounds").sort(Geometry.topleftComparator);
    }
}

function getPageItemsByCoordinates(coords, page) {
    if (!!coords == false) {
        return null;
    }
    var coordinates = new Geometry(coords);
    var _page = page || app.activeWindow.activePage;
    var allItems;
    if (_page.pageItems.count() > 0) {
        allItems = _page.pageItems.everyItem().getElements();
    } else {
        return null
    }
    var sortedItems = allItems.whose(function (item) {
        return (coordinates.contains(item) == true && item.itemLayer.visible == true)
    })
    if (sortedItems.length == 0) {
        return null
    } else {
        return sortedItems
    };
}

function groupByModule() {
    var pages = app.activeDocument.pages.everyItem().getElements();
    var modules = [];

    pages.forEach(function (page) {
        $.writeln(page.documentOffset + 1);
        var pageLayoutGeometry = getMasterPageLayout(page);
        if (pageLayoutGeometry == null) {
            return
        }
        var pageItemsByModule = pageLayoutGeometry.map(function (moduleField) {
            return getPageItemsByCoordinates(moduleField, page);
        })
        pageItemsByModule.forEach(function (moduleContents, moduleNumber) {
            $.writeln(moduleContents);
            var moduleName = "modul_" + (moduleNumber + 1) + "-" + (page.documentOffset + 1);
            if (moduleContents == null || moduleContents.length == 1) {
                return
            } else {
                var currentModule = app.activeDocument.groups.add(moduleContents, app.activeDocument.layers.itemByName(module_layerName), LocationOptions.AT_END, undefined, { name: moduleName });
                modules.push(currentModule);
                $.writeln(moduleName);
            }
        });
    });
    return modules;
}

function ungroupModules() {
    app.activeDocument.groups.everyItem().getElements().forEach(function (group) {
        if (group.name.indexOf("modul") != -1) {
            group.ungroup();
        } else {
            return
        }
    })
}

function getEmptyLayoutFields() {
    var emptyModules = [];
    app.activeDocument.pages.everyItem().getElements().forEach(function (page) {
        var pageLayout = getMasterPageLayout(page);
        if (pageLayout == null) {
            return
        }
        pageLayout.forEach(function (layoutField, fieldIndex) {
            var thisName = [fieldIndex + 1, "/", page.documentOffset + 1].join("");
            //$.writeln(thisName);
            if (getPageItemsByCoordinates(layoutField, page) == null) {
                emptyModules.push(thisName);
            }
        })
    })
    if (emptyModules.length == 0) {
        return null
    } else {
        return emptyModules
    }
}

function getContents(pageitem) {
    switch (true) {
        case pageitem instanceof TextFrame:
        case pageitem instanceof Text:
        case pageitem instanceof Character:
        case pageitem instanceof Word:
        case pageitem instanceof Paragraph:
            return pageitem.contents;
        case pageitem instanceof Link:
            return pageitem.linkResourceURI;
        case pageitem instanceof Graphic:
        case pageitem instanceof Image:
            return pageitem.itemLink.linkResourceURI;
        default:
            return null;
    }
};

function generateDataSetString() {
    try {
        var modules = groupByModule();

        var header = "LP\tSTRONA\tMODUL NR\tFOTO\tPRODUCENT\tNAZWA\tDOPISEK\tNETTO\tBRUTTO\n"
        var dataset = modules.map(function (module, indx) {

            var indexes = module.allPageItems.getAll("allGraphics").nonEmpty().getAll("itemLink").getAll("name");
            if (indexes.length == 0) {
                indexes = "null"
            } else {
                indexes = indexes.join(",").replace(/\.tif/gmi, "");
            }

            var cenowki = module.allPageItems.map(function (frm) {
                if (frm.constructor.name == "TextFrame") {
                    if (frm.hasOwnProperty("contents") && frm.contents.includes("\uFFFC")) {
                        if (frm.contents.charAt(0) == "\uFFFC") {
                            return "od " + frm.contents.replace(/\uFFFC/gmi, "").replace("\x03", ",");
                        } else {
                            return frm.contents.replace(/od /gmi, "").replace("\uFFFC", "").replace("\x03", ",");
                        }
                    } else {
                        return
                    }
                }
            });
            if (cenowki.join("").length == 0) {
                cenowki = ["SPRAWDŹ", "CENĘ"];
            }


            var opis = module.allPageItems.map(function (frm) {
                if (frm.constructor.name == "TextFrame") {
                    if (frm.hasOwnProperty("contents") && frm.contents.includes("\x03\x03")) {
                        if(frm.contents.includes("\n") && frm.contents.match(/\n/gmi).length > 1){
                            frm.contents = frm.contents.replace(/\n/gmi,"\r").replace("\r", "\n");
                        }
                        var lines = frm.contents.split("\r");
                        if (lines.length >= 3) {
                            return [lines[0].replace("\n", " "), lines[1].replace("\x03", ""), lines[2].replace("\x03\x03", "").replace(", różne rodzaje", "]")];
                        } else {
                            return ["OPIS", "MODUŁU", "NIEKOMPLETNY"];
                        }
                    }
                }
            })

            return [indx+1, module.name.split("_")[1].split("-").reverse(), indexes, opis, cenowki].flatten().nonEmpty().join("\t");
        })
        var output = header + dataset.join("\n");
        var outfile = File(ad.filePath.fullName+"/aboutJS-ZESTAWIENIE_"+ad.name.replace(".indd", "")+".csv");
        outfile.encoding = "UTF16LE";
        outfile.open("w");
        outfile.write(output);
        outfile.close();
        outfile.parent.execute();
        return output;
    } catch (err) {
        $.global.e = err;
        return err;
    } finally {
        ungroupModules();
    }
}