function DataSet(file, header){
    this.rawData = String();
    this.file = File();
    this.rows = [];
    this.header = this.rows[0];
    this.length = this.rows.length;
    this.dataType = ""

}

function DataSetRow(dataset, data, type){
this.parent = dataset;
this.stringData = "";
this.index = 0;



}


