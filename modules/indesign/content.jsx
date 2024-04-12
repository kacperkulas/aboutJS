function Contents(ref){

    if(Object.prototype.hasOwnProperty.call(ref, "contents") == false){
        throw new Error("ReferenceError: Cannot create contents object for referenced entity.");
    }

    this.reference = ref;
    this.data = ref.contents;
    this.parent = ref.parent;
    this.type = ref.constructor;

};

Contents.prototype = new Object.EMPTY("[object Content]");
Contents.prototype.set = function(newData){
    this.reference.contents = newData;
    this.data = this.reference.contents;
    return this.data;
};


TextFrame.prototype.edit = function(newContent){
    if(this.tables.length == 0){
        var formatting = this.getParagraphFormatting();
        this.contents = newContent;
        this.recompose();
        this.paragraphs.everyItem().getElements().forEach(function(par, i){
            par.appliedParagraphStyle = formatting[i];
        });
    }
};
TextFrame.prototype.getParagraphFormatting = function(){
    return this.paragraphs.everyItem().getElements().map(function(par){
        return par.appliedParagraphStyle
    })
};

TextFrame.prototype.getTextContents = function(){
    var cont = this.parentStory.contents;
    var tbls = this.tables.everyItem().getElements();
    var anch = this.textFrames.everyItem().getElements();
    var para = this.paragraphs.everyItem().getElements();

    var anchorindex = [cont.search(/\uFFFC/gmi)].flatten();
    var tableindex = [cont.search(/\x16/gmi)].flatten();
    $.writeln(tableindex, "|", anchorindex, "|", this.tables.length);
    
    var self = this;
   if(tableindex[0] != -1){
    tableindex.forEach(function(charindex, tblindex){
        var tcon = "\n----------\n\t"+self.tables.item(tblindex).contents.flatten().join("\r\t")+"\n----------\n";
        cont = Array.prototype.splice.call(cont, [charindex, 1, tcon]);
    });
   }
//    if(anchorindex[0] != -1){
//     anchorindex.forEach(function(charindex, ancindex){
//         cont = cont.replace("\uFFFC","\n==========\n\t"+anch[ancindex].contents+"\n==========\n");
//     });
//    }

   return cont;

}

var test = ad.selection[0].getTextContents()
$.bp();

TextFrame.prototype.getMappedContents = function(){
    
}
