
function __type(lines) {
    switch (lines) {
        case 0: return "spacer"
        case 1: return "singleline"
        default: return "multiline"
    }
}

function __lines(type) {
    switch (type) {
        case "spacer": return 0;
        case "singleline": return 1;
        default: return 3;
    }
}


function UIControls() {

    
    //creation properties
    this.type = "";
    this.lines = NaN;
    this.label = "";
    this.content = "";
    this.isValid = false;
    
    this.index = NaN;
    this.reference = null;
    this.output = "";
    this.parent = null;
}


UIControls.singleline = function singleline(width, height) {
    var g = UserInterface.constructors.group(UserInterface.activeInstance);
    UserInterface.constructors.label(this.label, width, height, g);
    UserInterface.constructors.singleline(this.content, width, height, g);
    return g["control"];
};

UIControls.multiline = function multiline(width, height) {
    var g = UserInterface.constructors.group(UserInterface.activeInstance);
    UserInterface.constructors.label(this.label, width, height, g);
    UserInterface.constructors.multiline(this.content, width, height, g);
    return g["control"];
}

UIControls.spacer = function spacer(width, height) {
    var g = UserInterface.constructors.group(UserInterface.activeInstance);
    UserInterface.constructors.label(this.label, width, 0, g);
    UserInterface.constructors.singleline(this.content, width, 0, g);
    return g["control"];
}

// UIControls.prototype = aboutJS.utils.emptyObject("[object UIControls]");
// UIControls.prototype.__superclass__ = UserInterface;
// UIControls.prototype.constructor = UIControls;
// UIControls.prototype.type = "";
// UIControls.prototype.lines = NaN;
// UIControls.prototype.label = "";
// UIControls.prototype.content = "";
// UIControls.prototype.index = NaN;
// UIControls.prototype.reference = null;
// UIControls.prototype.output = "";
// UIControls.prototype.parent = null;
// UIControls.prototype.isValid = false;

// UIControls.prototype.add = function add(target) {
//     this.parent = target;
//     switch (this.lines) {
//         case 0: this.reference = UIControls.spacer.call(this); break;
//         case 1: this.reference = UIControls.singleline.call(this); break;
//         default: this.reference = UIControls.multiline.call(this, undefined, this.lines * UserInterface.defaults.lineHeight); break;
//     }
//     this.isValid = true;
//     return this.reference;
// };
UIControls.prototype.__proto__ = null;
UIControls.prototype.toString = function(){
    return "[" + (typeof this)+ " " + this.constructor.name + "]";
}

UIControls.prototype.nextControl = function () {
    if (this.parent == null) {
        return undefined;
    }
    var nControl = this.parent.getUIControls(this.index + 1);
    if (nControl instanceof UIControls) {
        if (nControl.type == "spacer") {
            return nControl.nextControl();
        } else {
            return nControl
        }
    } else {
        return null
    }
};

UIControls.prototype.previousControl = function () {
    if (this.parent == null) {
        return undefined;
    }
    var pControl = this.parent.getUIControls(this.index - 1);
    if (pControl instanceof UIControls) {
        if (pControl.type == "spacer") {
            return pControl.previousControl();
        } else {
            return pControl
        }
    } else {
        return null
    }
};

UIControls.prototype.stringify = function (minified) {
    var string = '{\
            \"type\" : \"'+ this.type + '\",\
            \"label\" : \"'+ this.label + '\",\
            \"contents\" : \"'+ this.contents + '\",\
            \"lines\" : '+ this.lines + ',\
            \"index\" : '+ (this.index || "null") + ',\
            \"output\" : \"'+ this.output + '\",\
            \"dimensions\" : {\
                \"height\" : '+ this.dimensions.height + ',\
                \"width\" : '+ this.dimensions.width + '\
            }\
        }';

    if (minified == true) {
        return string.remove("\n").remove("\t").replace(/\ \:\ /gm, ":").replace(/\ +/gm, "");
    } else {
        return string;
    }
}

var _tcs1 = 'multiline {lines: 3, label: "labelString", contents: "contentsString"}'
var _tcs2 = 'singleline {lines: 3, label: "labelString"}'
function _parseFromResourceString(resource){
    var arrayString = resource.split(" ", 1);
    var _type = arrayString.shift();
    var _propvalues = arrayString.match(/(?!\ |\{|, )\S+(?=,|})/gmi);
    var _propkeys = arrayString.match(/(?!\,\ |\{|, )\S+(?=\:)/gmi);
    var parsed = new Object.EMPTY("[object UIControls]");
    parsed.type = _type;
    _propkeys.forEach(function(e,i){
        parsed[e] = _propvalues[i];
        return
    });
    Object.assign(this, parsed);    
}

UIControls.prototype.parse = function (string) {
   var object = aboutJS.require("JSON").parse(string);
   var instance = object.setPrototypeOf(object, this.constructor.prototype);
   return Object.assign(this, instance);
};

$.bp();