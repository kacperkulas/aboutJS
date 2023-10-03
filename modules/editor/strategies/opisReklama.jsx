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
    if(newLines == null){
        newLines = ["\n"];
    }
    var styles = _getStyles(pageitem);
    var newContent = lines.map(function(e,i){
        var newlinechar = (i >= newLines.length) ? newLines.lastItem() : newLines[i];
        return e + newlinechar;
    });
    pageitem.contents = newContent.join("");
    pageitem.recompose();
    pageitem.lines.everyItem().getElements().forEach(function(e,i){
        if(styles[i].name != "[None]"){
            var linestyle = (i >= styles.length) ? styles.lastItem() : styles[i];
            e.applyCharacterStyle(linestyle)
            return
        }else{
            return
        }
    })
    return true
};

function _newLines(pageitem) {
    return pageitem.contents.match(/\r|\n/gm);
};

function _getStyles(pageitem){
    var styles = pageitem.lines.everyItem().appliedCharacterStyle;
    return styles;
}