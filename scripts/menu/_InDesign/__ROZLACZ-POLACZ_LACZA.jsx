    //@targetengine "aboutJS"
function unlink(link){
    if(link instanceof Link){
        if(link.linkResourceURI.split(".").pop() == "nope"){
            return link.reinitLink(link.linkResourceURI.replace("nope", "tif"));
        }else{
            return link.reinitLink(link.linkResourceURI.replace("tif", "nope"));
        }
    }
}

function run(){
    //@targetengine "aboutJS"
    app.activeDocument.links.everyItem().getElements().forEach(function(l){
        return unlink(l);
    })
}

run();
