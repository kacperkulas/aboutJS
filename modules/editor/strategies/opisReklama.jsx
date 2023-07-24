strategy.name = "Opis Reklama";
strategy.ui.controls = "multiline";
strategy.ui.lines = 3;
strategy.ui.label = "Opis";
strategy.ui.help = "Opis cenówki"

strategy.ui.defaultContent = "Producent\rnazwa\ndopisek";

strategy.conditions[0] = '(pageitem instanceof TextFrame) == true;';
strategy.conditions[1] = 'pageitem.name.toLowerCase().indexOf("opis") != -1;';
strategy.conditions[2] = 'pageitem.insertionPoints.firstItem().pointSize == 7';


strategy.contentGetter = function (pageitem) {
    return pageitem.contents.replace(/\r/gm, "\n");
};

strategy.contentSetter = function (pageitem, content) {
    var lines = content.lines();
    var newLines = _newLines(pageitem);
    var inserted;
    var pitemLines = pageitem.lines.everyItem().contents;
    pitemLines.forEach(function (e, i) {
        e.contents = lines[i];
        inserted = i;
    });
    if (inserted < lines.length) {
        var rest = lines.slice(inserted + 1);

    }
};

function _newLines(pageitem) {
    return pageitem.contents.match(/\r|\n/gm).join(" ").toUnicode().split(" ");
};

function _getStyles(pageitem){
    var styles = pageitem.lines.everyItem().appliedCharacterStyle;
    return styles;
}