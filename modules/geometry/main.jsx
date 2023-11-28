var Point = require.local("geometry/point.jsx");

function Geometry(reference) {
    if (!!reference == false) {
        return;
    }
    switch (true) {
        case reference instanceof TextFrame:
        case reference instanceof Rectangle:
        case reference instanceof Oval:
        case reference instanceof Group:
            this.reference = reference;
            break;
        case reference instanceof Link:
            this.reference = reference.parent;
            break;
        case reference instanceof Graphic:
        case reference instanceof Image:
            this.reference = reference.parent;
            break;
        default:
            throw Error("TypeError: Cannot compute geometry for instances of" + reference.constructor.name);
    }
    var g_bounds = this.reference.geometricBounds;
    var v_bounds = this.reference.visibleBounds;
    this.width = g_bounds[3] - g_bounds[1];
    this.height = g_bounds[2] - g_bounds[0];
    this.center = new Point((g_bounds[1] + (this.width / 2)), (g_bounds[0] + (this.height / 2)));
    this.area = this.width * this.height;
    this.bounds = new Object.EMPTY("Geometry Bounds");
    this.bounds.left = g_bounds[1];
    this.bounds.top = g_bounds[0];
    this.bounds.right = g_bounds[3];
    this.bounds.bottom = g_bounds[2];
}

Geometry.prototype = new Object.EMPTY("[object Geometry]");

Geometry.prototype.intersects = function () {
    var elements = Array.prototype.slice.call(arguments).map(function (e) {
        if (e instanceof Geometry) {
            return e.reference.duplicate();
        } else {
            return e.duplicate();
        }
    });

    try{
        var testitem = this.reference.duplicate().intersect(elements);
        testitem.remove();
        return true;
    }catch(error){
        return false
    }finally{
        elements.forEach(function(e){
            if(e.isValid){
                e.remove();
            }
        });
        if(!!testitem && testitem.isValid){
            testitem.remove();
        }
    }

}