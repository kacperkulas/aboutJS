var ad = app.activeDocument;
var nm = ad.name;
var pt = ad.fullName;
var file = File(pt);
var infoarray = nm.split(/[_.]/g).slice(-2);
var newname = infoarray[0].match(/\d*/)[0]

var saveOpts = new TiffSaveOptions();
saveOpts.transparency = true;
saveOpts.imageCompression = TIFFEncoding.TIFFLZW;
saveOpts.layers = true;

var savePath = "/Volumes/lublin/_EUROCASH/EUROCASH FOTO/";
//var savePath = "lublin:_EUROCASH:EUROCASH FOTO:";

app.activeDocument.saveAs(File(savePath + newname + ".tif"), saveOpts, false);
//app.activeDocument.close(SaveOptions.DONOTSAVECHANGES);