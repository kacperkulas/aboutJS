module.exports.rayCasting = function (point, polygon) {
    var n = polygon.length;
    var isIn = false
    var x = point[0]
    var y = point[1]
    var x1, x2, y1, y2

    x1 = polygon[n - 1][0]
    y1 = polygon[n - 1][1]

    for (var i = 0; i < n; ++i) {
        x2 = polygon[i][0];
        y2 = polygon[i][1];

        if (y < y1 !== y < y2 && x < (x2 - x1) * (y - y1) / (y2 - y1) + x1) {
            isIn = !isIn;
        }
        x1 = x2
        y1 = y2
    }

    return isIn;
}

module.exports.inBoundsOf = function (b1, b2, tolerance) {
    var sanitized = [];
    var _tolerance = tolerance || 0;
    [b1, b2].forEach(function (arg) {
        switch (arg.constructor.name) {
            case "TextFrame":
            case "Rectangle":
                sanitized.push(arg.geometricBounds);
                break;
            case "Array":
                switch (arg.length) {
                    case 2:
                        sanitized.push([arg[1], arg[0], arg[1], arg[0]]);
                        break;
                    case 4:
                        sanitized.push(arg);
                        break;
                    default:
                        return null
                }
                break;
            default:
                return null
        }
    });

    var tests = [];
    var a = sanitized[0],
        b = sanitized[1];
        if(
            a[0]>=(b[0]-_tolerance) &&
            a[2]<=(b[2]+_tolerance) &&
            a[1]>=(b[1]-_tolerance) &&
            a[3]<=(b[3]+_tolerance)
        ){
            return true
        }else{
            return false
        }
}
