aboutJS.require("polyfills");
var JSON = aboutJS.require("JSON");
var ReferencedProperty = aboutJS.require("pageitem/referencedproperty.jsx");
var __project = "eurocash";

function getItemSchemas(project){
    var schemaPath = __root+"/projects/"+project+"/resources/pageitems/pageitem_schemas.json";
    var schemaString = aboutJS.utils.readFile(schemaPath, function(k,v){return aboutJS.utils.reviver(k,v)});
    var schema = JSON.parse(schemaString);
    detachProto(schema, project+" PageItems Schema")
    return schema //Object.assign(schema, {__proto__:null, valueOf:function(){return project+" PageItem schemas"}});
}

function detachProto(object, typeName){
    var assignment = function(name){return {__proto__:null, valueOf:function(){return name}}};
    Object.assign(object, assignment(typeName));
    for(p in object){
        if(typeof object[p] === "object" && object[p] !== null){
            detachProto.call(null, object[p], p);
            Object.assign(object[p], assignment((object[p]["name"]||p)))
        }
    }
    return object
};



function _foreach(arraylike, callback){
    for(pty in arraylike){
        if(typeof arraylike[pty] !== "function"){
            callback(arraylike[pty], pty, arraylike);
        }
    }
}
function placeAsset(){};
function createReferenceProperties(){};
function createStandardProperties(){};
function createMethods(){}

function AboutItem(schemaName) {
    var _schema = getItemSchemas(__project)[schemaName];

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