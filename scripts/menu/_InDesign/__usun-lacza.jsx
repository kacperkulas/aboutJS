//@targetengine "aboutJS"
var _prompt = prompt("podaj scieżkę");
//_prompt = "\"file:/" + _prompt + "\"";
$.writeln(_prompt); //DEBUG
var links = app.activeDocument.links.everyItem().getElements().whose({filePath:_prompt});
$.writeln(links.length);
links.forEach(function(link){
    link.parent.remove();
});