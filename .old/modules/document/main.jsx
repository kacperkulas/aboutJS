var folders = [
    "/pdf",
    "/jpg",
    "/resources"
];

function getFolderPath(name){
    try{
        return File(app.activeDocument.fullName).parent.fullName + ((typeof name == "undefined") ? "" : "/"+name);
    }catch(err){
        return null
    }
}

function makeFileSystem(){
    var path = getFolderPath();
    if(!!path==false){
        $.writeln("Cannot create folder structure: Document is not saved!");
        return false
    }

    folders.forEach(function(e){
        var folder = Folder(path+e);
        if(!folder.exists){
            folder.create();
        }else{
            return
        }
    });
    return true
}

function openLocation(name){
    var path = getFolderPath(name);
    var folder = Folder(path);
    if(folder.exists){
        return folder.execute()
    }else{
        return false
    }
}

