var g_fn = require.local("geometry/utils.jsx");

function Point(x, y) {
    switch (true) {
        case typeof x == "number" && typeof y == "number":
            this.x = x;
            this.y = y;
            break;

        case x instanceof Array && !!y == false:
            if (x[0] instanceof Number && x[1] instanceof Number) {
                this.x = x[0];
                this.y = x[1];
            } else {
                return null;
            }
            break;

        case typeof x == "string" && !!y == false:
            var values = x.match(/[\d.]+/gmi);
            if (values.length < 2) {
                return null
            } else {
                this.x = Number(values[0]);
                this.y = Number(values[1]);
            }
            break;

        case x instanceof Point && !!y == false:
            this.x = x.x;
            this.y = x.y;
            break;
    }
    this.valueOf = function(){
        return new Array(this.x, this.y);
    }
}

Point.prototype = new Object.EMPTY("[object Point]");
Point.prototype.constructor = Point;
// Point.prototype.valueOf = function () {
//     return [this.x, this.y];
// };

Point.prototype.toString = function () {
    return ["[", this.x, ",", this.y, "]"].join("");
};

Point.prototype.distanceTo = function (target) {
    var tgt = new Point(target);
    if (!!tgt == false) {
        throw Error("TypeError: Cannot parse target point.");
    }
    var dx = tgt.x - this.x;
    var dy = tgt.y - this.y;
    var distance = Math.sqrt(Math.pow(dx, 2) + Math.pow(dy, 2));
    return distance;
}

Point.prototype.deltaY = function (target) {
    var tgt = new Point(target);
    if (!!tgt == false) {
        throw Error("TypeError: Cannot parse target point.");
    }
    return tgt.y - this.y;
}

Point.prototype.deltaX = function (target) {
    var tgt = new Point(target);
    if (!!tgt == false) {
        throw Error("TypeError: Cannot parse target point.");
    }
    return tgt.x - this.x;
}

Point.prototype.inside = function (polygon) {
   return g_fn.rayCasting([this.x, this.y], polygon);
}
// Point.prototype.inside = function (polygon) {
//     var nVertices = polygon.length,
//         inside = false,
//         p1 = new Point(polygon[0]),
//         p2;
//         y = this.y;
//         x = this.x;

//     for (var i = 1; i <= nVertices; i++) {
//         p2 = new Point(polygon[i % nVertices]);
//         if (y > Math.min(p1.y, p2.y)) {
//             if (y <= Math.max(p1.y, p2.y)) {
//                 if (x <= Math.max(p1.x, p2.x)) {
//                     var x_intersection = ((y - p1.y) * (p2.x - p1.x)) / (p2.y - p1.y) + p1.x;

//                     if (p1.x === p2.x || x <= x_intersection) {
//                         inside = !inside;
//                     }
//                 }
//             }
//         }

//         p1 = p2;
//     }

//     return inside;
// }

module.exports = Point;