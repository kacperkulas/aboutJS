//loadorder:1
Array.prototype.forEach = function(callback, thisArg){
    if (!typeof callback == "function"){throw new Error("TypeError - Callback is not a function!")};
    var _thisArg = thisArg || this;
    for(var i = 0; i < _thisArg.length; i++){
      _thisArg[i] = callback(_thisArg[i], i, thisArg);
      $.bp();      
    };
    return _thisArg;
  };                

function Collection(){
    return new CollectionConstructor(arguments);

    function CollectionConstructor(){
        switch(arguments.length > 0){
            case true:

                function mapArgs(element, index, thisArg){
                    
                    return element;

                };
                var args = arguments;
                Array.prototype.forEach.call(args, mapArgs, args);
                this.length = arguments.length;
                break;

            default:
                this.length = 0;
                break;
        };
    };
};

var a = new Collection(1,2,3,4,5);
$.bp();

