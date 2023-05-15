aboutJS.require("polyfills");
var JSON = aboutJS.require("JSON");
var ReferencedProperty = aboutJS.require("pageitem/referencedproperty.jsx").ReferencedProperty;
var SpecifiedProperty = aboutJS.require("pageitem/referencedproperty.jsx").SpecifiedProperty;
var __project = "eurocash";
//var __libdir = "/projects/"+__project+"/resources/libraries"
var __schema = getItemSchemas(__project);

id.counter = 0;
function id(){
    return function(){return id.counter++}();
};

function detachProto(object, typeName){
    var assignment = function(name){return {__proto__:null, valueOf:function(){return name}}};
    Object.assign(object, assignment(typeName));
    for(p in object){
        if(typeof object[p] === "object" && object[p] !== null){
            detachProto.call(null, object[p], p);
            Object.assign(object[p], assignment((object[p]["name"] + "Schema"||p)))
        }
    }
    return object
};

function getItemSchemas(project){
    var schemaPath = aboutJS.require.resolve("/projects/"+project+"/resources/pageitems/pageitem_schemas.json");
    var schemaString = aboutJS.utils.readFile(schemaPath);//, function(k,v){return aboutJS.utils.reviver(k,v)}
    var schema = JSON.parse(schemaString);
    detachProto(schema, project+" PageItems Schema")
    return schema //Object.assign(schema, {__proto__:null, valueOf:function(){return project+" PageItem schemas"}});
}

function _foreach(arraylike, callback){
    for(pty in arraylike){
        if(typeof arraylike[pty] !== "function"){
            callback(arraylike[pty], pty, arraylike);
        }
    }
}
function getPageItemOf(base, item){
    var _item = base.pageItems.itemByName(item);
    if(_item.isValid == true){
        return _item
    }else{
        return 
    }    
};

function accessorToSpecifier(accessorString){
   // var __specifiers = JSON.parse(aboutJS.utils.readFile(__dirname+"/specifiers.json"));
   var _specifiers = JSON.parse(aboutJS.utils.readFile(__root+"/modules/pageitem/specifiers.json"));
   var tokens = Object.keys(_specifiers);
   var replacements = Object.values(_specifiers);
   var _string = accessorString;
   

   tokens.forEach(function(token, index){
    _string = _string.replace(new RegExp(token,"gm"), replacements[index]);
   });

   return _string;
}

function getContainerSpecifier(thisArg){
    var _adSpc = "/document[0]/page-item[@name=\""+ thisArg.assetName +"\"]";
    return _adSpc
};
function getPageItemSpecifier(thisArg, pageItemIndex){
    var _piSpc = "/document[@id=1]/group[@name=\""+ thisArg.assetName +"\"]/page-item["+ pageItemIndex +"]";
    return _piSpc;
}
//function ReferencedProperty(referenceObject, getter, setter, type, mutator, stringifier) {
function specifyReferencedProperties(thisArg, schema){
    var _ = thisArg;
    var referencedProperties = schema[_.typeName].referencedProperties;
    _foreach(referencedProperties, function(e,i,t){
        _[e.name] = new SpecifiedProperty(getPageItemSpecifier(thisArg, i), e.referenceGetter, e.referenceSetter, e.dataType, e.mutator);
    });

}

function createReferencedProperties(thisArg, typeName){
    var _ = thisArg;
    var referencedProperties = __schema[_.typeName].referencedProperties;
    _foreach(referencedProperties, function(e,i,t){
        _[e.name] = new ReferencedProperty(_.container.itemByName(e.referencePageItemName), e.referenceGetter, e.referenceSetter, e.dataType, e.mutator);
    });
};

function createStandardProperties(){};
function createMethods(){}

function AboutItem(schemaName) {
   
    this.isConstructed = false;
    this.typeName = schemaName;
    this.uid = id();
    this.assetName = this.typeName+"_"+this.uid;

    specifyReferencedProperties(this, __schema);
};

AboutItem.prototype.__proto__ = null;
AboutItem.prototype.toString = function () { return "[aboutJS PageItem]" };



AboutItem.prototype.items = function (index) {
    var _allItems = [];
    for (var prop in this) {
        if (Object.prototype.hasOwnProperty.call(this, prop)) {
            _allItems.push(prop);
        }
    };
    if (typeof index === "undefined") {
        return _allItems;
    } else {
        return _allItems[index];
    }
}

//module.exports.aboutItem = AboutItem;
