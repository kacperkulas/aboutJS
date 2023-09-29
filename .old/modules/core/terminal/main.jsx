function TerminalMessage(index, author, message){
    this.index = index;
    this.contents = message;
    this.author = author;
    //this.color = [];
};

TerminalMessage.prototype.valueOf = function(){
    return this.author+"> "+this.contents+"\t"
};

TerminalMessage.prototype.toString = function(){
    return this.valueOf();
};


