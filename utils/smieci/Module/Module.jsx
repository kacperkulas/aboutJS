function Module(){

    function ModuleConstructor()

        var module = {};
        module.__proto__ = null;
        module.constructor = null;
        module.valueOf = function(){
            return "[object Module]";
        };
        delete module.__proto__;
        delete module.constructor;

        module.name=module.dependencies=module.path=module.id = undefined;

        module.init = function(){

        };
        module.resolveDependencies = function(){

        };

    
}  


var a = new Function;
a.name = "lol"