function Timer(name){
    this.name = name;
    this.running = false;
    this.begin = undefined;
    this.finish = undefined;
}

Timer.prototype = new Object.EMPTY("[object Timer]");
Timer.prototype.start = function(){
    if(this.running == true){
        return
    }
    this.begin = Date.now();
    this.running = true;
    return this.begin;
};
Timer.prototype.end = function(){
    if(this.running == false){
        return this.string
    }
    this.finish = Date.now();
    this.running = false;
    var result = this.finish-this.begin;
    this.h = Math.round(result/(3600000))
    result -= this.h*3600000;
    this.m = Math.round(result/60000);
    result -= this.m*60000;
    this.s = Math.round(result/1000);
    result -= this.s*1000;
    this.ms = Math.abs(result);
    this.string = [((typeof this.name != "undefined") ? this.name+" - " : ""), this.h, ":", this.m, ":", this.s, ".", this.ms].join("");
    return this.string;
}

module.exports.Timer = Timer;