strategy.name = "Opis Reklama";
strategy.ui.controls = "multiline";
strategy.ui.lines = 3;
strategy.ui.label = "Opis";
strategy.ui.help = "Opis cenówki"

strategy.ui.defaultContent = "Producent\rnazwa\ndopisek";

strategy.conditions[0] = 'pageitem instanceof TextFrame;';
strategy.conditions[1] = 'pageitem.paragraphs.length >= 2;';
strategy.conditions[2] = 'pageitem.insertionPoints.firstItem().pointSize == 7';


strategy.contentGetter = function (pageitem) {
        return pageitem.contents.replace(/\r/gm, "\n");
    };

strategy.contentSetter = function (pageitem, content) {
   var  = content.split(/\n|\r/gm);
   var inserted;
   var pitemParagraphs = pageitem.paragraphs.everyItem().getElements();
   pitemParagraphs.forEach(function(e,i){
    e.contents = pgraphs[i];
    inserted = i;
   });
   if(inserted < pgraphs.length)
};

function _newLines(pageitem){
    return pageitem.contents.match(/\r|\n/gm).join(" ").toUnicode().split(" ");
}