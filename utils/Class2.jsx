function Class(className, derivedFrom){
    // Class.prototype = Object.prototype;
    // Class.prototype.constructor = Class;
     Class.prototype.toString = function(){
         return "[object Class]";
    }
    
    derivedFrom = derivedFrom || "Class";
    var ctor = $.global[className] = function(){
        this.valueOf = function(){
            return "[object "  + className + "]";
        };        
        this.toString = function(){
            return "[object "  + className + "]";
        };        
    };
    switch(derivedFrom){
        case "Class":
            Class.prototype = new Object();
            Class.prototype.constructor = Class;
            ctor.prototype = Class.prototype;
            ctor.prototype.constructor = $.global[className];
            Class.prototype.toString.call(ctor.prototype, className);
            break;
        default:
            ctor.prototype = new $.global[derivedFrom]; 
            ctor.prototype.constructor = $.global[className];
            Class.prototype.toString.call(ctor.prototype, derivedFrom);
        };
    return ctor;
};

new Class("Module");
new Class("ECDModule", "Module");
new Class("ECDProduct", "ECDModule");
var a = new Module;
var b = new ECDModule;
var c = new ECDProduct;

new Class("Script");
var d = new Script;
$.bp();