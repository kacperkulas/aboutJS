function Export(){
    this.iteration = 0;
    this.type = 2;
    this.document = null;
    this.output = new Object.EMPTY("Output Data Subset");
    this.output.files = [];
    this.output.documentPages = [];
    this.ui = null;
}

var ExportType = {
    WEB_FINAL : 0,
    PRINT_FINAL : 1,
    PREVIEW : 2,
    INTERNAL : 3
}