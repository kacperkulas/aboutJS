aboutJS.require("polyfills").main();
var JSON = aboutJS.require("JSON");

function generateCommandString(){

};

function getLowResImage(imageName){
    var config = { //do zrefaktorowania pod docelowy config!
        serverPath : "\\\\Volumes\\lublin",
        fotoPath : "\\\\Volumes\\lublin\\_EUROCASH\\EUROCASH%20FOTO"
    };

    var imagePath = config.fotoPath + "\\" + imageName;


};

function createCommandBAT(cmdEnum, cmdString){

};

function getFolderImages(fltrEnum, folderPath){
    var f = Folder(folderPath);
    var files = f.getFiles(fltrEnum);
    var filePaths = files.map(function(e,i,t){return e.fullName});
    return filePaths;
};

const CommandEnum = {
    LOWRES72DPI_14 : "convert $INPUT$ -scale 25% -density 72 $OUTPUT$",
}

const FileEnum = {
    INPUT : "$INPUT$",
    OUTPUT : "$OUTPUT$",
    JPG : "*.jpg,*.jpeg",
    TIFF : "*.tif,*.tiff",
    PNG : "*.png"
}

