

function generateSynthFill(properties){

    var w = UnitValue(properties.width, "mm");
    var h = UnitValue(properties.height, "mm");
    var r = properties.resolution;
    var n = properties.name;



    app.documents.add(w,h,r, n, DocumentFill.TRANSPARENT, 1, BitsPerChannelType.EIGHT, "ISO Coated v2 300% (ECI)");
    app.activeDocument.selection.selectAll();

    var idsyntheticFill = stringIDToTypeID("syntheticFill");
    var desc239 = new ActionDescriptor();
    var idnull = stringIDToTypeID("null");
    var ref2 = new ActionReference();
    var iddocument = stringIDToTypeID("document");
    var idordinal = stringIDToTypeID("ordinal");
    var idtargetEnum = stringIDToTypeID("targetEnum");
    ref2.putEnumerated(iddocument, idordinal, idtargetEnum);
    desc239.putReference(idnull, ref2);
    var iddocumentID = stringIDToTypeID("documentID");
    desc239.putInteger(iddocumentID, 59);
    var idlayerID = stringIDToTypeID("layerID");
    desc239.putInteger(idlayerID, 2);
    var idprompt = stringIDToTypeID("prompt");
    desc239.putString(idprompt, properties.prompt);
    var idserviceID = stringIDToTypeID("serviceID");
    desc239.putString(idserviceID, """clio""");
    var idmode = stringIDToTypeID("mode");
    var idsyntheticFillMode = stringIDToTypeID("syntheticFillMode");
    var idinpaint = stringIDToTypeID("inpaint");
    desc239.putEnumerated(idmode, idsyntheticFillMode, idinpaint);
    var idserviceOptionsList = stringIDToTypeID("serviceOptionsList");
    var desc240 = new ActionDescriptor();
    var idclio = stringIDToTypeID("clio");
    var desc241 = new ActionDescriptor();
    var idgi_PROMPT = stringIDToTypeID("gi_PROMPT");
    desc241.putString(idgi_PROMPT, properties.prompt);
    var idgi_MODE = stringIDToTypeID("gi_MODE");
    desc241.putString(idgi_MODE, """tinp""");
    var idgi_SEED = stringIDToTypeID("gi_SEED");
    desc241.putInteger(idgi_SEED, -1);
    var idgi_NUM_STEPS = stringIDToTypeID("gi_NUM_STEPS");
    desc241.putInteger(idgi_NUM_STEPS, -1);
    var idgi_GUIDANCE = stringIDToTypeID("gi_GUIDANCE");
    desc241.putInteger(idgi_GUIDANCE, 6);
    var idgi_SIMILARITY = stringIDToTypeID("gi_SIMILARITY");
    desc241.putInteger(idgi_SIMILARITY, 0);
    var idgi_CROP = stringIDToTypeID("gi_CROP");
    desc241.putBoolean(idgi_CROP, false);
    var idgi_DILATE = stringIDToTypeID("gi_DILATE");
    desc241.putBoolean(idgi_DILATE, false);
    var idgi_CONTENT_PRESERVE = stringIDToTypeID("gi_CONTENT_PRESERVE");
    desc241.putInteger(idgi_CONTENT_PRESERVE, 0);
    var idgi_ENABLE_PROMPT_FILTER = stringIDToTypeID("gi_ENABLE_PROMPT_FILTER");
    desc241.putBoolean(idgi_ENABLE_PROMPT_FILTER, true);
    var iddualCrop = stringIDToTypeID("dualCrop");
    desc241.putBoolean(iddualCrop, true);
    var idgi_ADVANCED = stringIDToTypeID("gi_ADVANCED");
    desc241.putString(idgi_ADVANCED, """{"enable_mts":true}""");
    var idclio = stringIDToTypeID("clio");
    desc240.putObject(idclio, idclio, desc241);
    var idnull = stringIDToTypeID("null");
    desc239.putObject(idserviceOptionsList, idnull, desc240);
    executeAction(idsyntheticFill, desc239, DialogModes.NO);
}