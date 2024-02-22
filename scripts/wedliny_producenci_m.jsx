//@targetengine "aboutJS";

function range(arr) {
    var i, val;
    var idx = 0;            // Array index
    var str = "";           // The result string
    const len = arr.length; // This is for readability not performance

    // The loop is terminated in its body to manage the seperator
    while (true) {
        i = 0;
        str += (val = arr[idx++]);

        // Look ahead for a sequence
        while (idx + i < len && arr[idx + i] === val + i + 1) {
            i++;
        }
        // Was here a sequence found ? 
        if (i > 1) {        // add it to the string and skip over the sequence
            str += "-" + arr[(idx += i) - 1];
        }
        if (idx === len) { // All done then return result
            return str;
        }
        str += ", ";        // add the separator
    }
}

function main() {
    //@targetengine "aboutJS";
    var ramki = app.activeDocument.allPageItems.whose(function (e) { return e.name.search(/opis/gmi) != -1 }).whose(function (e) { return e.parentPage != null });
    var producenci = ramki.map(function (e) { if (e.name.indexOf("brutto") == -1) { return [e.lines.firstItem().contents.replace(/\n|\r/gmi, ""), e.parentPage.documentOffset + 1] } }).unique();
    var p = [], z = [];

    producenci.forEach(function (e) {
        var record = e;
        var producent = record[0].toTitleCase();
        var strona = record[1];
        var index = p.indexOf(producent);

        if (index == -1) {
            var pid = p.push(producent);
            z[pid - 1] = [];
            z[pid - 1].push(strona);
        } else {
            z[index].push(strona);
        }
    });

    var results = p.map(function (e, i) {
        return e + " " + range(z[i].unique());
    });

    alert("Pierwsze linijki ramek opisów:\n" + results.join("\n"));
}

module.exports.main = main;