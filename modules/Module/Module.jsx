function Module(){

    function ModuleConstructor()

        var _module = {};
        _module.__proto__ = null;
        _module.constructor = null;
        _module.valueOf = function(){
            return "[object Module]";
        };
        delete _module.__proto__;
        delete _module.constructor;

        _module.name=_module.includes=_module.path=_module.id = undefined;

        _module.init = function(){

        };
        _module.resolveDependencies = function(){

        };

    
}  