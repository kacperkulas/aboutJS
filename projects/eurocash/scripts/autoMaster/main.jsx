aboutJS.require("polyfills");

function insert(frame, str) {
    var endIndex = frame.contents.indexOf("\uFFFC");
    frame.characters.itemByRange(0, endIndex - 1).remove();
    frame.insertionPoints[0].contents = str;
};

function getLibrary() {

    var lib = app.libraries.itemByName("AA_skryptowe.indl");
    if (lib == undefined) {
        lib = app.libraries.add(File(aboutJS.require.resolve("/projects/eurocash/AA_skryptowe.indl")));
    }

    return lib;
}

function replaceBOM() {
    $.writeln("Removing BOM...")
    var counter = 0;
    app.activeDocument.groups.everyItem().textFrames.everyItem().characters.everyItem().getElements().whose({contents: "\uFEFF"}).forEach(function (e, i, t) {
        e.remove();
        counter++;
    })
    return $.writeln("Removed "+counter+" Byte Order Mark characters.")
};

function styleReplacementChoice(){

    
    function populateDropdown(_ddown){
        var parStyles = app.activeDocument.allParagraphStyles;
        for (var i = 0; i < parStyles; i++){
            _ddown.add("item", parStyles[i].name);
        }
    };
    
    var stylesArray = [];
    for(var i = 0 ; i<app.activeDocument.allParagraphStyles.length; i++){
        var currPar = app.activeDocument.allParagraphStyles[i];
        stylesArray.push(currPar.name);
    }



/*
Code for Import https://scriptui.joonas.me — (Triple click to select): 
{"activeId":5,"items":{"item-0":{"id":0,"type":"Dialog","parentId":false,"style":{"enabled":true,"varName":null,"windowType":"Dialog","creationProps":{"su1PanelCoordinates":false,"maximizeButton":false,"minimizeButton":false,"independent":false,"closeButton":true,"borderless":false,"resizeable":false},"text":"Style do podmiany","preferredSize":[200,0],"margins":16,"orientation":"column","spacing":10,"alignChildren":["center","top"]}},"item-1":{"id":1,"type":"DropDownList","parentId":3,"style":{"enabled":true,"varName":null,"text":"DropDownList","listItems":"Item 1, -, Item 2","preferredSize":[180,0],"alignment":"center","selection":0,"helpTip":null}},"item-2":{"id":2,"type":"DropDownList","parentId":4,"style":{"enabled":true,"varName":null,"text":"DropDownList","listItems":"Item 1, -, Item 2","preferredSize":[181,0],"alignment":null,"selection":0,"helpTip":null}},"item-3":{"id":3,"type":"Panel","parentId":0,"style":{"enabled":true,"varName":null,"creationProps":{"borderStyle":"etched","su1PanelCoordinates":false},"text":"Cena Netto","preferredSize":[200,0],"margins":10,"orientation":"column","spacing":10,"alignChildren":["left","top"],"alignment":null}},"item-4":{"id":4,"type":"Panel","parentId":0,"style":{"enabled":true,"varName":null,"creationProps":{"borderStyle":"etched","su1PanelCoordinates":false},"text":"Cena Brutto","preferredSize":[200,0],"margins":10,"orientation":"column","spacing":10,"alignChildren":["left","top"],"alignment":null}},"item-5":{"id":5,"type":"Button","parentId":0,"style":{"enabled":true,"varName":null,"text":"Ok","justify":"center","preferredSize":[0,0],"alignment":null,"helpTip":null}}},"order":[0,3,1,4,2,5],"settings":{"importJSON":true,"indentSize":false,"cepExport":false,"includeCSSJS":true,"showDialog":true,"functionWrapper":false,"afterEffectsDockable":false,"itemReferenceList":"None"}}
*/ 

// DIALOG
// ======
var dialog = new Window("dialog"); 
    dialog.text = "Style do podmiany"; 
    dialog.preferredSize.width = 200; 
    dialog.orientation = "column"; 
    dialog.alignChildren = ["center","top"]; 
    dialog.spacing = 10; 
    dialog.margins = 16; 

// PANEL1
// ======
var panel1 = dialog.add("panel", undefined, undefined, {name: "panel1"}); 
    panel1.text = "Cena Netto"; 
    panel1.preferredSize.width = 200; 
    panel1.orientation = "column"; 
    panel1.alignChildren = ["left","top"]; 
    panel1.spacing = 10; 
    panel1.margins = 10; 


var dropdown1 = panel1.add("dropdownlist", undefined, undefined, {name: "dropdown1", items: stylesArray}); 
    dropdown1.selection = 0; 
    dropdown1.preferredSize.width = 180; 
    dropdown1.alignment = ["center","top"]; 

    

// PANEL2
// ======
var panel2 = dialog.add("panel", undefined, undefined, {name: "panel2"}); 
    panel2.text = "Cena Brutto"; 
    panel2.preferredSize.width = 200; 
    panel2.orientation = "column"; 
    panel2.alignChildren = ["left","top"]; 
    panel2.spacing = 10; 
    panel2.margins = 10; 

var dropdown2 = panel2.add("dropdownlist", undefined, undefined, {name: "dropdown2", items: stylesArray}); 
    dropdown2.selection = 0; 
    dropdown2.preferredSize.width = 180; 

    //populateDropdown(dropdown2);
// DIALOG
// ======
var button1 = dialog.add("button", undefined, undefined, {name: "button1"}); 
    button1.text = "Ok"; 
var onClickResult = [];
button1.onClick = function(){
       // dialog.hide();
       // dialog.close();
        onClickResult = [dropdown1.selection.index, dropdown2.selection.index];
        //$.writeln("onClick - " + onClickResult);
        dialog.close(onClickResult);
        return onClickResult;
        //app.activeDocument.insertLabel("styleReplacements", result.join(", "));
        //spierdalaj();
    }
//populateDropdown(dropdown1);
//populateDropdown(dropdown2);
//function spierdalaj(){
//}
dialog.show();
dialog.onClose = function(){

    var result = onClickResult;
    //$.writeln("onClose - " + result);
    return result;
}
return dialog.onClose();
}

function styleReplacement(choices){
    var nettoStyle = app.activeDocument.allParagraphStyles[choices[0]];
    var bruttoStyle = app.activeDocument.allParagraphStyles[choices[1]];

    app.activeDocument.allParagraphStyles[3].remove(bruttoStyle);
    app.activeDocument.allParagraphStyles[2].remove(nettoStyle);
    app.activeDocument.paragraphStyleGroups.item(0).remove();

}

function replacePriceCommas(group) {
    var frames = group.textFrames.everyItem().getElements().whose({ name: "cenaNetto" });
    for (var f = 0; f < frames.length; f++) {
        insert(frames[f].textFrames[0], frames[f].textFrames[0].contents.replace(",", "\x03"));
        insert(frames[f], frames[f].contents.replace(",", "\x03"));
    }
};

function replaceBracketDescription(group) {
    var frames = group.textFrames.everyItem().getElements().whose({ name: "ramkaOpis" });
    for (var f = 0; f < frames.length; f++) {
        frames[f].contents = frames[f].contents.replace("]", ", różne rodzaje")
    }
};

function removeIfEmpty(group) {

    if (
        group.name == "grupaModul"
        && group.pageItems.itemByName("ramkaOpis").words.count() == 2
        && group.pageItems.itemByName("ramkaOpis").words[0].contents == "\x03"
        && group.pageItems.itemByName("ramkaOpis").words[1].contents == "\x03\x03"
        && group.pageItems.itemByName("foto1").allGraphics.length == 0
    ) {
        group.remove();
        return true;
    }


    return false;
}
//TODO Piktogram makroregiony
function removeEmptyImageFrames(group) {
    var numbers = group.pageItems.itemByName("nrFoto").contents.match(/\d+/g);
    if(numbers === null){
        return
    };
    if(numbers.constructor.name == "Array"){
        numbers = numbers.join("\n");
    }
    if(numbers.constructor.name == "Number"){
        numbers = numbers.toString();
    }
    var fotos = [group.pageItems.itemByName("foto1"), group.pageItems.itemByName("foto2")];
    fotos.forEach(function(e,i,t){
        if(e.allGraphics.length == 0){
            return e.remove();
        };
        var fotoname = e.allGraphics[0].itemLink.name.split(".")[0];
        if(e.allGraphics.length != 0 && numbers.indexOf(fotoname)!=-1){
            numbers = numbers.replace(fotoname, "").replace("\n", "");
            e.fit(FitOptions.PROPORTIONALLY);
            return e;
        };
    });

    if(numbers.length == 0 || numbers == "\n"){
        group.pageItems.itemByName("nrFoto").remove();
    }
    else{
        group.pageItems.itemByName("nrFoto").contents = numbers;
    };

};

function removeEmptyUwagi(group) {
    var frames = group.pageItems.everyItem().getElements().whose({ name: "ramkaUwagi" });
    for (var f = frames.length - 1; f >= 0; f--) {
        if (frames[f].contents == "") {
            frames[f].remove();
        }
        else {
            frames[f].fit(FitOptions.FRAME_TO_CONTENT);
        }
    }
}

function insertCenaOd(group) {

    var lib = getLibrary();

    var anchoredItemAsset = lib.assets.itemByName("#od_zakotw");
    var cenaOdType = 1; //tutej wartość z wyboru


    var frames = group.pageItems.everyItem().getElements().whose({ name: "cenaNetto" });


    for (var f = frames.length - 1; f >= 0; f--) {
        if (frames[f].contents.lastIndexOf("Od") != -1) {
            switch (cenaOdType) {
                case 1:
                    frames[f].words[0].remove();
                    frames[f].characters[0].remove();
                    anchoredItemAsset.placeAsset(frames[f].insertionPoints[0]);
                    break;
                case 0:
                    frames[f].words[0].remove();
                    frames[f].characters[0].remove();
                    frames[f].insertionPoints[0].contents = "\x03od\r";
                    break;
            }
        }
    }
};

function bruttoZaKilogram(group) {
    if (group.pageItems.itemByName("ramkaUwagi").contents.lastIndexOf("brutto/kg") != -1) {
        group.pageItems.itemByName("cenaNetto").textFrames[0].textFrames[0].contents = "brutto/kg";
        group.pageItems.itemByName("ramkaUwagi").contents = group.pageItems.itemByName("ramkaUwagi").contents.replace("brutto/kg", "");
    }
}

function insertPiktogramy(group) {

    function associatePiktogram(uwaga) {

        var associations = [
            ["przy zakupie", "piktogramPZ"],
            ["1 paleta", "piktogram1pal"],
            ["sprawdź cenę", "piktogramSC"],
            ["sprawdź pakiet", "piktogramSP"],
            ["nowość", "piktogramN"],
            ["mielona", "kawaMielona"],
            ["ziarnista", "kawaZiarnista"],
            ["rozpuszczalna", "kawaRozpuszczalna"],
            ["cappuccino", "kawaCappuccino"],
            ["kraj pochodzenia", "piktogramKP"]
        ];

        var toInsert = [];
        var text = uwaga.toLocaleLowerCase();
        for (var a = 0; a < associations.length; a++) {
            if (text.lastIndexOf(associations[a][0]) != -1) {
                toInsert.push(associations[a][1]);
            }
        }

        return toInsert;
    }

    var factors = [
        [-2.4999999989, -71.0604969986, 48.8113631236, 2.5],
        [-2.4999999989, -47.1209939972, 48.8113631236, 26.4395030014],
        [-2.4999999989, -23.1814909958, 48.8113631236, 50.3790060029]
    ];

    var lib = getLibrary();

   
        if (group.pageItems.itemByName("ramkaUwagi").hasOwnProperty("contents") == false) {
            return
        }
        var uwagi = group.pageItems.itemByName("ramkaUwagi").contents;
        var piktogramy = associatePiktogram(uwagi);
        if (piktogramy.length != 0) {
            for (var p = 0; p < piktogramy.length; p++) {
                var asset = lib.assets.itemByName(piktogramy[p]);

                var newGB = [];
                newGB[0] = group.geometricBounds[0] - factors[p][0];
                newGB[1] = group.geometricBounds[1] - factors[p][1];
                newGB[2] = group.geometricBounds[2] - factors[p][2];
                newGB[3] = group.geometricBounds[3] - factors[p][3];

                var parentPage = group.parentPage.documentOffset;

                var piktoFrame = app.activeDocument.pages[parentPage].textFrames.add(app.activeDocument.layers.itemByName("strzałki/piktogramy"), LocationOptions.UNKNOWN, group.parentPage, { geometricBounds: newGB });
                asset.placeAsset(piktoFrame.insertionPoints[0]);
                // piktoFrame.characters[0].anchoredObjectSettings.releaseAnchoredObject();
                // piktoFrame.remove();
            }
        }
    }

function moduleDistributeLayers(group) {

    var moduleContents = group.pageItems.everyItem().getElements();
    group.ungroup();

    for (var c = 0; c < moduleContents.length; c++) {
        switch (moduleContents[c].name) {
            case "nrFoto":
                moduleContents[c].move(app.activeDocument.layers.itemByName("nr foto"));
                break;

            case "ramkaOpis":
                moduleContents[c].move(app.activeDocument.layers.itemByName("cena/txt"));
                break;

            case "cenaNetto":
                moduleContents[c].move(app.activeDocument.layers.itemByName("cena/txt"));
                break;

            case "foto1":
                moduleContents[c].move(app.activeDocument.layers.itemByName("produkty"));
                break;

            case "foto2":
                moduleContents[c].move(app.activeDocument.layers.itemByName("produkty wiele"));
                break;

            case "ramkaModul":
                moduleContents[c].move(app.activeDocument.layers.itemByName("linie/tło"));
                break;

            case "ramkaUwagi":
                moduleContents[c].move(app.activeDocument.layers.itemByName("uwagi"));
                break;

            default:
                break;
        };
    };
};

var run = function(){app.doScript(function(){
    var style = styleReplacementChoice();
    styleReplacement(style);
    replaceBOM();

    $.writeln("Beginning batch process:");
    var groups = app.activeDocument.groups.everyItem().getElements().whose({name:"grupaModul"});


    groups.forEach(function(e,i,t){
        try{
            $.writeln("Group " + i + "/" + groups.length);
            if(removeIfEmpty(e)){
                $.writeln("\t^ Empty, skipping processing for this group.");
                return;
            };
            bruttoZaKilogram(e);
            removeEmptyUwagi(e);
            replaceBracketDescription(e);
            replacePriceCommas(e);
            removeEmptyImageFrames(e);
            insertCenaOd(e);
            insertPiktogramy(e);
            moduleDistributeLayers(e)
        }catch(err){
            $.write(" : " + err.description);
            $.write(" : " + err.line);
            throw err
        };
       
    });

    $.writeln("Done.");
    return;
}, ScriptLanguage.JAVASCRIPT, undefined, UndoModes.ENTIRE_SCRIPT, "Auto")};
















