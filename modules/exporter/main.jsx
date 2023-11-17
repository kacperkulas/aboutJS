function Export(type, pages){

}

Export.jpg = function(pages){
    
}

Export.pdf = function(type){

}

function getFolder(name){
    var documentFolder = app.documents[0].filePath;
    var workingPath = documentFolder.fullName + "/" + name;
    var workingFolder = Folder(workingPath);
    if(!workingFolder.exists){
        workingFolder.create();
    }

    return workingFolder;
};

function getExportIterationNumber(){
    var iteration;
    var iterations = getFolder("pdf").getFiles().map(function(e){return Number(e.name)});
    if(iterations.length == 0){
        iteration = 1;
    }else{
        iteration = Math.max(iterations)+1;
    }
    return iteration;
};

function getExportIterationFolder(type){
    var currentIteration = getExportIterationNumber();
    var exportFolder = getFolder(type + "/" + currentIteration);
    return exportFolder;
}


function getDocumentExportName(){
    var eI = getExportIterationNumber();
    var eN = app.documents[0].name.split(".")[0]+"_"+eI;
    return eN;
}