$.bp();
var JSON = aboutScript.require("JSON");



function _nullPrototype(object){
    function cb(o){
        for(p in o){
            if(typeof o[p] == "object"){
                cb(o[p]);
            }
            if(o.__name != undefined){
                o.__proto__ = null;
                o.toString = function(){
                    return o.__name;
                };
                delete o.__name;
            }
            else{
                o.__proto__ = null;
                o.toString = function(){
                    return "empty Object";
                };
            }

        }
    }

    return cb(object);
}

