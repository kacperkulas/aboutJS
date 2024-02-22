var detectionTolerance = 0.1 //[mm] - tolerancja wykrywania położenia ramek;

var Point = require.local("geometry/point.jsx"),
    methods = require.local("geometry/utils.jsx");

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
    this.center = [g_bounds[1] + (this.width / 2), g_bounds[0] + (this.height / 2)];
    this.area = this.width * this.height;
    this.bounds = g_bounds;
    this.bounds.left = g_bounds[1];
    this.bounds.top = g_bounds[0];
    this.bounds.right = g_bounds[3];
    this.bounds.bottom = g_bounds[2];
    this.vertices = [[this.bounds.left, this.bounds.top], [this.bounds.right, this.bounds.top], [this.bounds.left, this.bounds.bottom], [this.bounds.right, this.bounds.bottom]]
    this.vertices.topleft = [this.bounds.left, this.bounds.top];
    this.vertices.topright = [this.bounds.right, this.bounds.top];
    this.vertices.bottomleft = [this.bounds.left, this.bounds.bottom];
    this.vertices.bottomright = [this.bounds.right, this.bounds.bottom];
}


Geometry.prototype = new Object.EMPTY("[object Geometry]");

Geometry.prototype.contains = function (object) {
    if(object instanceof Geometry){
        object = object.bounds;
    }
    return methods.inBoundsOf(object, this.bounds, detectionTolerance);
};
Geometry.prototype.excludes = function (object) {
    if(object instanceof Geometry){
        object = object.bounds;
    }
    return !(methods.inBoundsOf(object, this.bounds, detectionTolerance));
};
Geometry.prototype.collides = function(object){
    if(object instanceof Geometry){
        object = object.vertices;
    }
    var self = this;
    var result = false;
    object.forEach(function(point){
        result = self.contains(point);
    });
    return result;
    
}

module.exports = Geometry;