function ClassTemplate(){

}




function Class(){
    var _name = arguments[0];
    var _constructor = Function(
        "return function " + _name.toTitleCase() + "(){};"
    );
    _constructor.prototype = aboutJS.utils.emptyObject("[object "+_name+"]");
    _constructor.prototype.constructor = _constructor.bind(_constructor);   
    return _constructor;
}

function Prototype() {
    this.constructed;
    if(arguments.callee.prototype.isPrototypeOf(this)&&!this.constructed){
        var name = arguments[0].toTitleCase();
        var str = "[object " + arguments.callee.name + "]";
        var tSfn = function(a){return a};
        var constr = new Function("return function "+name+"(){};")();
        var prt = aboutJS.utils.emptyObject("a");
        prt.toString = tSfn.bind(prt);
        constr.prototype=prt;

        return new constr
    }
    $.writeln("hahaha")
}






};
















 function _isPrototypeOf(instance) {
    var _instanceproto = Object(instance.__proto__);
    var _this = Object(this);
    if (_this === _instanceproto) {
        return true
    } else if (typeof _instanceproto["__proto__"] !== "undefined") {
        return this.isPrototypeOf.call(instance.__proto__)
    } else {
        return false
    }
};



function _prototypeGetter(){
    var __toStringName = "[object " + this.classname.toTitleCase() + "]";
    var __proto
};

function _prototypeGetter


function Class(){
    this.properties = 
}

Class.__typename = "Class";
Class.__superclass = null;
Class.__subclasses = [];
Class.__instances = [];

Class.prototype.__proto__ = null;
Class.prototype.__classname = null;
Class.prototype.constructor = Class;
Class.prototype.toString = function () {
    if (typeof this.__proto__)
        return "[" + (this.constructor.__typename).toLowerCase() + " " + this.__classname + "]";
};

Class.prototype.isPrototypeOf = function (instance) {
    var _instanceproto = Object(instance.__proto__);
    var _this = Object(this);
    if (_this === _instanceproto) {
        return true
    } else if (typeof _instanceproto["__proto__"] !== "undefined") {
        return this.isPrototypeOf.call(instance.__proto__)
    } else {
        return false
    }
};

var test1 = new Class("test1");
var test2 = new Class("test2");
var test3 = new Class("test3");
var test4 = new Class("test4");

Class.prototype.extends = function (superclass) {
    var _cBody = 'return function %1(){};'
    var _constructor = $.global[this.__class] = Function(_cBody.replace("%1", this.__class))();
    _constructor.__typename = this.constructor.__typename;
    _constructor.__superclass =
        _constructor.__class = this.__class;
    _constructor.prototype.__proto__ = this.constructor.prototype;
    _constructor.prototype.constructor = $.global[this.__class];
    _constructor.prototype.toString = function () {
        return "[" + (_constructor.__typename).toLowerCase() + " " + _constructor.__class + "]";
    };
    return _constructor
};
