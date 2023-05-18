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





/**
 * @example OPENOFFICE CALC - WHAT YOU SEE IS WHAT YOU GET!!! vs EXCEL - WHAT YOU GET IS NOT WHAT YOU EXPECT :D
 * W calcu kopiowanie całego wiersza nie kopiuje ukrytych kolumn + z pustych wartości wycina tabulatory
 * W excelu kopiuje z ukrytymi kolumnami
 */
// ORYGINALNY NAGŁÓWEK [l=14]
// 0        1           2       3       4       5       6           7   8       9       10      11      12  13
// STRONA	MODUL NR	UWAGI	FOTO	DOPISEK	NAZWA	PRODUCENT	JM	OP ZB	RABAT	NETTO	BRUTTO	VAT	@FOTO

// NAGŁÓWEK BEZ NRU STRONY [l=13]
// 0        1       2       3       4        5          6   7       8       9       10      11  12
// MODUL NR	UWAGI	FOTO	DOPISEK	NAZWA	PRODUCENT	JM	OP ZB	RABAT	NETTO	BRUTTO	VAT	@FOTO

// NAGŁÓWEK Z NUMEREM STRONY, BEZ UKRYTYCH KOLUMN [l=10]
// 0        1           2       3       4       5       6           7       8       9     
// STRONA	MODUL NR	UWAGI	FOTO	DOPISEK	NAZWA	PRODUCENT	NETTO	BRUTTO	@FOTO

// NAGŁÓWEK BEZ NRU STRONY I UKRYTYCH KOLUMN [l=9]
// 0         1       2       3       4       5           6      7        8
// MODUL NR	UWAGI	FOTO	DOPISEK	NAZWA	PRODUCENT	NETTO	BRUTTO	@FOTO

// NAGŁÓWEK Z SAMYCH DANYCH DO REKLAM [l=8]
// 0         1       2       3       4           5       6      7
// UWAGI	FOTO	DOPISEK	NAZWA	PRODUCENT	NETTO	BRUTTO	@FOTO

// NAGŁÓWEK Z SAMYCH DANYCH DO CENOWEK[l=6]
// 0         1       2       3          4        5
// UWAGI	DOPISEK	NAZWA	PRODUCENT	NETTO	BRUTTO

//case 14: [2,4,5,6,10,11]
//case 13: [1,3,4,5,9,10]
//case 11: [2,4,5,6,8,9]
//case 9: [1,3,4,5,6,7]
//case 8: [0,2,3,4,5,6]
//case 6: [0,1,2,3,4,5]

