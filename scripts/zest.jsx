//@targetengine "aboutJS"
var __file = File("/Users/kacper.kulas/Documents/aboutJS/ec13.txt"); //ścieżka do pliku z zestawieniem
var colsToSearch = [0, 1, 2]; //kolumny do utworzenia nazwy kwalifikowanej elementów
var qNameSptr = "/"; //separator członów nazwy kwalifikowanej

function fs_rdf() {
    __file.open("r");
    var content = __file.read();
    __file.close();
    return content
}

var rows = fs_rdf().lines()
var header = rows[0].split("\t");
var cells = rows.slice(1)
//$.writeln(header, cells[0], cells[1])

var products = [];

function makeProducts(keys, values) {

    var result = {
        index: products.length
    };
    result.toString = function(){return "record"+this.index}

    var _values = values.split("\t");

    if (_values.length == 0){return}
    

    _values.forEach(function (value, ind) {
        result[keys[ind]] = value
    })

    products.push(result);
    return result;
}

cells.forEach(function (cell) {
    makeproducts(header, cell);
});


var qNames = products.map(function (record) {
    var qname = colsToSearch.map(function (col) {
        return record[header[col]];
    }).join(qNameSptr);
    $.writeln(qname); //DEBUG
    
    record.qName = qname;
    return qname;
}).unique();


$.bp();
$.writeln(qNames);