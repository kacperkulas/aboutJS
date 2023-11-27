function Point(x,y){
    switch(true){
        case typeof x == "number" && typeof y == "number":
            this.x = x;
            this.y = y;
            break;

        case x instanceof Array && !!y == false:
            if(x[0] instanceof Number && x[1] instanceof Number){
                this.x = x[0];
                this.y = x[1];
            }else{
                return null;
            }
            break;

        case typeof x == "string" && !!y == false:
            var values = x.match(/[\d.]+/gmi);
            if(values.length < 2){
                return null
            }else{
                this.x = Number(values[0]);
                this.y = Number(values[1]);
            }
            break;

        case x instanceof Point && !!y == false:
            this.x = x.x;
            this.y = x.y;
            break;
    }
}

Point.prototype = new Object.EMPTY("[object Point]");

Point.prototype.valueOf = function(){
    return [this.x, this.y];
};

Point.prototype.toString = function(){
    return ["[", this.x, ",", this.y, "]"].join("");
};

Point.prototype.distanceTo = function(target){
    var tgt = new Point(target);
    if(!!tgt == false){
        throw Error("TypeError: Cannot parse target point.");
    }
    var dx = tgt.x - this.x;
    var dy = tgt.y - this.y;
    var distance = Math.sqrt(Math.pow(dx,2) + Math.pow(dy,2));
    return distance;
}

Point.prototype.deltaY = function(target){
    var tgt = new Point(target);
    if(!!tgt == false){
        throw Error("TypeError: Cannot parse target point.");
    }
    return tgt.y - this.y;
}

Point.prototype.deltaX = function(target){
    var tgt = new Point(target);
    if(!!tgt == false){
        throw Error("TypeError: Cannot parse target point.");
    }
    return tgt.x - this.x;
}

module.exports = Point;