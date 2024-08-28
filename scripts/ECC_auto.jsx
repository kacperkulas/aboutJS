//@targetengine "aboutJS"
var scope = this;
var moduleSorter = require.local("geometry").topleftComparator;
var modulePositions = [
    "5.000000000,5.000000000,53.00000000,71.00000000",
    "5.000000000,74.50000000,53.00000000,140.5000000",
    "5.000000000,144.0000000,53.00000000,210.0000000",
    "56.70000000,5.000000000,104.7000000,71.00000000",
    "56.70000000,74.50000000,104.7000000,140.5000000",
    "56.70000000,144.0000000,104.7000000,210.0000000",
    "108.5000000,5.000000000,156.5000000,71.00000000",
    "108.5000000,74.50000000,156.5000000,140.5000000",
    "108.5000000,144.0000000,156.5000000,210.0000000",
    "160.2500000,5.000000000,208.2500000,71.00000000",
    "160.2500000,74.50000000,208.2500000,140.5000000",
    "160.2500000,144.0000000,208.2500000,210.0000000",
    "212.0000000,5.000000000,260.0000000,71.00000000",
    "212.0000000,74.50000000,260.0000000,140.5000000",
    "212.0000000,144.0000000,260.0000000,210.0000000"
]; //TODO
var serverPath = "/Volumes/lublin/_EUROCASH/EUROCASH FOTO/%index%.tif"
var objectPath = "/Volumes/lublin/_EUROCASH/GAZETKI/_ECCC/MASTER/ZASOBY/ECCC.indl"
var Get = {};
Get.library = function () {
    var libref = app.libraries.itemByName("ECCC.indl");
    if (libref.isValid) { return libref } else {
        var privatePath = __local + "/ECCC.indl";
        if (File(privatePath).exists == false || new Date(File(privatePath).created).getTime() != new Date(File(objectPath).created).getTime) {
            File(objectPath).copy(privatePath);
            app.libraries.add(File(privatePath));
            return Get.library();
        }
    }
}
Get.object = function (object) { var elementFile = File(objectPath.replace("%object%", object)); if (elementFile.exists) { return elementFile } else { return null } }
Get.modulesOnPage = function (page) { return page.groups.everyItem().getElements().whose({ name: "grupaModul" }) }
Get.description = function (group) { return group.textFrames.itemByName("opis") }
Get.annotations = function (group) { return group.textFrames.itemByName("uwagi").contents }

Get.link = function (group) { var rect = group.rectangles.itemByName("foto"); if(rect.graphics[0].isValid == true){return rect.graphics[0].itemLink}else{return null}}
Get.imageFrame = function (group) { return group.rectangles.itemByName("foto") }
Get.campaignTagFrame = function (group) { var pt = Get.pricetag(group); return pt.rectangles.itemByName("akcja") }
Get.pictogramsFrame = function (group) { return Get.pricetag(group).textFrames.itemByName("piktogramy") }
Get.backgroundStyle = function (group) { return group.pageItems.itemByName("tlo").appliedObjectStyle }
Get.position = function (group) { return (group.pageItems.itemByName("tlo").geometricBounds.map(function (e) { return e.toPrecision(10) }).join(",")) }
Get.positionOnPage = function (group) { return modulePositions.indexOf(Get.position(group)) }
Get.PZType = function(group){
    var uwagi = Get.annotations(group).toLowerCase();
    switch(true){
        case uwagi.includes("wielokrotn"):
            if(uwagi.includes("rabat")){
                return "PZwr"
            }else{
                return "PZwc"
            }
        case uwagi.includes("min"):
            if(uwagi.includes("rabat")){
                return "PZmr"
            }else{
                return "PZmc"
            }
        default:
            if(uwagi.includes("rabat")){
                return "PZr"
            }else{
                return "PZc"
            }
    }
}
Get.promotions = function (group) {
   var uwagi = Get.annotations(group).paragraphs().lastItem().toLowerCase();
   var promos = [];
   var searches = [
    "m;",
    "nowość",
    "przy zakupie",
    "pakiet"
   ];
   var assets = [
    "Regio","Nowosc", "PZ", "Pakiet"
   ]
   searches.forEach(function(s, i){
    if(uwagi.indexOf(s) != -1){
        if(assets[i] == "PZ"){
            promos.push(Get.PZType(group));
        }else{
            promos.push(assets[i])
        }
    }
   });
   return promos;
}
Get.promotionData = function (group) {
    var uwagi = Get.annotations(group).paragraphs().lastItem();
    return uwagi.toLowerCase().match(/\d+/gmi)
}
Get.pricetag = function (group) { return group.groups.itemByName("cenowka") }
Get.perUnit = function (group) { return Get.pricetag(group).textFrames.itemByName("jednostka").words[1]}

var Set = {};
Set.promotionData = function (group, data) {
    var pictogram = Get.pictogramsFrame(group).pageItems.everyItem().getElements().whose(function (p) { return p.name.indexOf("PZ") != -1 }).firstItem();
    if(!!pictogram == false){return}
    pictogram.textFrames.itemByName("warunek").words[0].contents = data[0];
    pictogram.textFrames.itemByName("wartosc").words[0].contents = data[1]; //TODO
};
Set.promotions = function(group){
    var promos = Get.promotions(group);
    var data = Get.promotionData(group);
    var frame = Get.pictogramsFrame(group);
    var lib = Get.library();
    promos.forEach(function(promo){
        var pict = lib.assets.itemByName(promo).placeAsset(frame.insertionPoints.lastItem())[0];
    })
    Set.promotionData(group, data);

    var akcjaFrame = Get.campaignTagFrame(group);
    var uwagi = Get.annotations(group).paragraphs().lastItem();
    if(uwagi.indexOf("A;") !=-1){
        akcjaFrame.fit(FitOptions.FRAME_TO_CONTENT);
    }else{
        akcjaFrame.remove()
    }
}
Set.placeMissing = function(group, index){
    var link = Get.link(group);
    if(!!link == false){
        var asset = Get.library().assets.itemByName("brak");
        Get.imageFrame(group).frameFittingOptions.fittingOnEmptyFrame = EmptyFrameFittingOptions.PROPORTIONALLY
        var frame = Get.imageFrame(group).textFrames.add();
        frame.textFramePreferences.verticalJustification = VerticalJustification.CENTER_ALIGN;
        var item = asset.placeAsset(frame.insertionPoints.firstItem())[0];
        item.paragraphs[0].words[0].contents = String(index);
    };
}

Set.megaokazja = function(group){
   
    var lib = Get.library();
    var assetLeft = lib.assets.itemByName("MegaOkazja_lewy");
    var assetRight = lib.assets.itemByName("MegaOkazja_prawy");
    if(group.parentPage.side == PageSideOptions.LEFT_HAND){
        assetLeft.placeAsset(app.activeDocument);
    }else{
        assetRight.placeAsset(app.activeDocument);
    }
}



var moduleCount;
var preflightDone = false;
function preflight() {
    if (app.activeDocument.extractLabel("alreadyProcessed") == true) {
        return alert("Dokument był już przetwarzany.")
    }

    if (typeof app.activeDocument.modules == "undefined") {
        app.activeDocument.modules = Object.EMPTY("Document module groups");
    }

    app.activeDocument.pages.everyItem().getElements().forEach(function (page) {
        page.modules = Get.modulesOnPage(page).sort(moduleSorter);
        app.activeDocument.modules.push(page.modules);
    })
    app.activeDocument.modules.flatten();
    moduleCount = app.activeDocument.modules.length;
    alert("Gotowy do przetwarzania.\nDo przetworzenia: " + moduleCount);
    preflightDone = true;
}

// function process() {

//     if (preflightDone == false) {
//         return
//     }
//     var onModule = 1;
//     var task = app.idleTasks.add();
//     task.name = "ECC: Przetwarzanie, " + onModule + "/" + moduleCount;
//     task.sleep = 1000;
//     task.addEventListener(IdleEvent.ON_IDLE, function () {
//         var processedModule = app.activeDocument.modules[onModule - 1];
//         //1)jesli modul jest drugi na stronie - to wypierdol o ile jest pusty
//         if (Get.positionOnPage(processedModule) == 1 && Is.empty(processedModule)) {
//             processedModule.remove();
//         }

//         //2)jesli modul jest pierwszy na stronie i ma typ "pasek" to nadaj styl "megaokazja" na tlo i przesun na modul 2 
//         //jesli stona jest nieparzysta lub zostaw jesli jest parzysta
//         if (Get.positionOnPage(processedModule) == 0 && Get.type(processedModule) == "pasek") {
//             Get.backgroundStyle(processedModule) = BackgroundStyles.megaokazja();
//             if (processedModule.parentPage.side == PageSideOptions.LEFT_HAND) {
//                 Get.position(processedModule) = modulePositions[1]
//             }
//         }

//         //3)jesli modul jest trzeci na stronie to przesun na 1 
//         //jesli strona jest nieparzysta lub zostaw jeśli jest parzysta
//         if (Get.positionOnPage(processedModule) == 2 && processedModule.parentPage.side == PageSideOptions.LEFT_HAND) {
//             Get.position(processedModule) = modulePositions[0];
//         }

//         //4)sprawdz czy nie pusty, jeśli pusty to sprawdz czy type to reklama i posiada indeks,
//         //jeśli nie pusty to zostaw, jeśli pusty opis, cenowka i foto to wypierdol
//         if (Is.empty(processedModule)) {
//             if (Get.type(processedModule).indexOf("rekl") == -1 || Get.annotations(processedModule).indexOf("F:\r") != -1) {
//                 processedModule.remove();
//             }
//         }

//         //5)wiszace spojniki w opisie, zamiana na lowerCase
//         var opis = Get.description(processedModule);
//         opis.texts.everyItem().changecase(ChangecaseMode.LOWERCASE);
//         opis.contents = opis.contents.replace(/(?<=(?:w|z|i|od|do|na|a|u|o|po))\s/gmi, SpecialCharacters.NONBREAKING_SPACE);//TODO sprawdzić

//         //6)wstaw brak w foto jesli nie ma lacza
//         if (Get.link(processedModule).isValid == false) {
//             var nrfoto = Get.assignedImage(processedModule);
//             Set.missingImage(processedModule, nrfoto);
//         }

//         //7)wstaw piktogramy w ramke/ogarnij akcje
//         var promoArray = Get.promotions(processedModule);
//         Set.promotion(processedModule, promoArray);

//         //8)uzupelnij dane piktogramow
//         if (promoArray.indexOf("PZCena") != -1 || promoArray.indexOf("PZRabat") != -1) {
//             var promoData = Get.promotionData(processedModule);
//             Set.promotionData(processedModule, promoData);
//         }
//         //9)Następny i zmień nazwę zadania
//         if (onModule / moduleCount != 1) {
//             onModule += 1;
//             task.name = "ECC: Przetwarzanie, " + onModule + "/" + moduleCount;
//             return
//         } else {
//             //10)Jeśli onModule/moduleCount == 1, usuń listener, usuń zadanie, alert że skończył, flaga jako insertLabel na dokumencie, elo.
//             return function () {
//                 task.eventListeners.everyItem().remove();
//                 task.remove();
//                 app.activeDocument.insertLabel("alreadyProcessed", "true");
//                 app.activeDocument.save(app.activeDocument.filePath);
//                 alert("Wykonano automatyczne przetwarzanie.");
//             }
//         }
//     })

// }