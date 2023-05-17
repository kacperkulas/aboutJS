aboutJS.require("polyfills");
var JSON = aboutJS.require("JSON");

function DataSet(){
    this.header;
    this.rawData;
};

DataSet.prototype.loadFile = function(fileName){
    try{
        if(typeof fileName === "undefined"){
            fileName = File.openDialog().fullName;
        };
        var _tempdoc = app.documents.add(false);
      
        app.excelImportPreferences.sheetName = "roboczy";
        app.excelImportPreferences.showHiddenCells = true;
        app.excelImportPreferences.tableFormatting = TableFormattingOptions.EXCEL_UNFORMATTED_TABBED_TEXT;
    
        var _frame = _tempdoc.textFrames.add();
        _frame.place(File(fileName), false);
        var data = _frame.parentStory.contents;
        this.rawData = data;
        _tempdoc.close(SaveOptions.NO);

        this.data = this.rawData.split(/\r|\n/);
        this.data.forEach(function(e){return e.replace(/\t+$/gm, "").split("\t")})
        this.header = this.data[0];
        this.data.remove(0);
        return true
    }catch(error){
        aboutJS.log([error.message], ["line: ", error.source.split("\n")[error.line]]);
        throw error;
    }
};

DataSet.prototype.generateAssets = function(project, assetType){
    var schema = JSON.parse(aboutJS.utils.readFile(aboutJS.require.resolve("/projects/"+project+"/resources/pageitems/data/"+assetType+".json")));
    var methods = aboutJS.require("/projects/"+project+"/resources/pageitems/data/"+assetType+".jsx");
}

