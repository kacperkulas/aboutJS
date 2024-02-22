function DataSet(){
    this.rawData = String();
    this.file = File();
    this.rows = [];
    this.header = this.rows[0];
    this.length = this.rows.length;
}