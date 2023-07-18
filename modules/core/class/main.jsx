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
