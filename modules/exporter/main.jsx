function Export(){
    this.folders = new Object.EMPTY("export folders");
    this.folders.main = ad.fullName.parent;
    this.folders.pdfs = Folder(this.folders.main.fullName+"/pdf");
    this.folders.jpgs = Folder(this.folders.main.fullName+"/jpg");
    this.iteration = 
}

function _getExportIteration(){
    var f = this.folders.pdfs.getFiles("*.pdf");
    var dates = f.get("created").map(getTime);
    var latestdate = Math.max(dates);
    var lastfile = f[dates.indexOf(latestdate)];

    return lastfile.fullName.match(/\d+\..+$/gmi)[0].split(".")[0];
}