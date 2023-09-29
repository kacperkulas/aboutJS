aboutJS.require("polyfills");
/**
 * @classdesc Automatyczny Enumerator. Instancje utworzone przez new zwracają metodę-konstruktor Enum.create(). 
 * @typedef Enum
 * @static @method Enum.create 
 * @param {string} key - nazwa enumeratora. Metoda create zwraca komunikaty w konsoli.
 * 
 * @static @method Enum.make
 * @param {string} key - nazwa enumeratora. Metoda make nie zwraca komunikatów.
 *
 * @return {Enum} 
 * @access Enum.KEY === (random) Number
 */


function Enum(key){
    Enum.create(key.toUpperCase());
    this.key = key.toUpperCase();
    this.value = Enum[this.key];
};
Enum.prototype.__proto__ = null;
Enum.prototype.valueOf = function () { return this.value };
Enum.prototype.toString = function () { return "[object Enumerator]" };

Enum.exists = function exists(arg) {
    if (typeof arg === "string" && arg !== "") {
        if (typeof Enum[arg.toUpperCase()] !== "undefined") { return true } else { return false };
    };
    if (typeof arg === "number" && arg !== NaN) {
        if (Object.values(Enum).includes(arg)) { return true } else { return false };
    };
}

Enum.create = function create(key) {
    if(typeof key !== "string"){return $.writeln("Enum name must be an instance of String!")};
    if(Enum.exists(String(key).toUpperCase())){return $.writeln("Enum.",key.toUpperCase(), " already exists!")};
    function _generate() {
        var _arr = new Array(10);
        _arr.forEach(function (e, i, t) {
            if ((Math.ceil(100 * Math.random() * Math.random()) * 10) >= 500) {
                return Math.ceil(Math.random() * 10 * Math.random() * Math.random() * Math.random() * 10);
            } else {
                return Math.floor(Math.random() * 10 * Math.random() * Math.random() * Math.random() * 10);
            }
        })
        return Number(_arr.join(""));
    };
    var _safetyCounter;
    while(_safetyCounter<9){
        var _value = _generate();
        if(!(Enum.exists(_value))){
            Enum[key.toUpperCase()] = _value;
            return $.writeln("Enum.",key.toUpperCase()," created. Value: ",_value);
        }else{
            _safetyCounter+=1;
            continue
        };
    }
    return $.writeln("Undefined error. Please declare Enum once again.");
}

Enum.make = function make(key) {
    
    if(Enum.exists(String(key).toUpperCase())){return};
    function _generate() {
        var _arr = new Array(10);
        _arr.forEach(function (e, i, t) {
            if ((Math.ceil(100 * Math.random() * Math.random()) * 10) >= 500) {
                return Math.ceil(Math.random() * 10 * Math.random() * Math.random() * Math.random() * 10);
            } else {
                return Math.floor(Math.random() * 10 * Math.random() * Math.random() * Math.random() * 10);
            }
        })
        return Number(_arr.join(""));
    };
    var _safetyCounter;
    while(_safetyCounter<9){
        var _value = _generate();
        if(!(Enum.exists(_value))){
            Enum[key.toUpperCase()] = _value;
            return;
        }else{
            _safetyCounter+=1;
            continue
        };
    }
    return
}

module.exports.Enumerator = Enum;