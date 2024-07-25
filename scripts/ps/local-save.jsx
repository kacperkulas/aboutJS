//@targetengine "droplet";


if ($.getenv("outdir") == null) {
    $.setenv("outdir", Folder.selectDialog().absoluteURI + "/__TIFF");
    if (Folder($.getenv("outdir")).exists == false) {
        Folder($.getenv("outdir")).create();
    }
}


var ad = app.activeDocument;
var nm = ad.name;
var pt = ad.fullName;
var file = File(pt);
var infoarray = nm.split(/[_.]/g).slice(-2);
var newname = infoarray[0].match(/\d*/)[0];


var saveOpts = new TiffSaveOptions();
saveOpts.transparency = true;
saveOpts.imageCompression = TIFFEncoding.TIFFLZW;
saveOpts.layers = true;


app.activeDocument.saveAs(File($.getenv("outdir") + "/" + newname + ".tif"), saveOpts, false);
app.activeDocument.close(SaveOptions.DONOTSAVECHANGES);

// """/Users/kacper.kulas/Downloads/export_ninebits_export_main_photos_jpg_2024-06-18_07_36_59 2/files/769814/BB_t1_769814.jpg\
// /Users/kacper.kulas/Downloads/export_ninebits_export_main_photos_jpg_2024-06-18_07_36_59 2/files/747794/BB_t1_747794.jpg\
// /Users/kacper.kulas/Downloads/export_ninebits_export_main_photos_jpg_2024-06-18_07_36_59 2/files/747687/BB_t1_747687.jpg\
// /Users/kacper.kulas/Downloads/export_ninebits_export_main_photos_jpg_2024-06-18_07_36_59 2/files/652558/BB_t1_652558.jpg\
// /Users/kacper.kulas/Downloads/export_ninebits_export_main_photos_jpg_2024-06-18_07_36_59 2/files/648274/BB_t1_648274.jpg\
// /Users/kacper.kulas/Downloads/export_ninebits_export_main_photos_jpg_2024-06-18_07_36_59 2/files/640995/BB_t1_640995.jpg"""
