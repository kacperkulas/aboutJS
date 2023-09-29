function scope() {
    if (typeof this.__filename != "undefined") {
        return this.__filename.split(".")[0].split("/").slice(-2).reverse().join("@");
    } else if (this === aboutJS) {
        return "@aboutJS"
    } else if (this === $.global) {
        return "@engine"
    } else {
        return "DEBUG"
    }
};

var date = function () {
    var D, Y, M, d, h, m, s, ms;
    D = new Date();
    Y = D.getFullYear();
    M = D.getMonth() + 1;
    d = D.getDate();
    h = D.getHours();
    m = D.getMinutes();
    s = D.getSeconds();
    ms = D.getMilliseconds();
    (s < 10) ? s = "0" + s.toString() : s = s;
    var result = [Y, M, d].join("/") + " " + [h, m, s].join(":") + "." + ms.toString();
    return result
};

function Log() {
    this.echo = false;
    this.messages = [];
    this.length = this.messages.length;
};

Log.prototype = new Object.EMPTY();
Log.prototype.toString = function () { return "Log: " + this.length + " entries." };
Log.prototype.w = function(){
    var args = Array.prototype.slice.apply(arguments);
    var msg = args.join(" ").replace(/  /gm, " ");
    var output = date() + " ["+scope()+"] > " + msg;
    this.length = this.messages.push(output);
    if(this.echo){
        $.writeln(output);
    }
};
Log.prototype.e = function(){
    var args = Array.prototype.slice.apply(arguments);
    var msg = args.join(" ").replace(/  /gm, " ");
    var output = date() + " ["+scope()+"] > " + msg;
    this.length = this.messages.push("[ERROR]: "+output);
    if(this.echo){
        throw Error(output);
    }
};
Log.prototype.print = function(n){
    n = 0 || n;
    var cut = this.messages.slice(-n);
    return $.writeln(cut.join("\n"));
}
Log.prototype.save = function(){
    var filename = __local+"/"+date().split(" ")[0].replace(/\//gm, "-")+"_aboutJS-log.txt"
    var logfile = File(filename);
    logfile.open("w");
    logfile.write(this.messages.join("\n"));
    var state = logfile.close();
    return state;
}

module.exports = Log;