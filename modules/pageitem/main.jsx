aboutJS.require("polyfills");
var JSON = aboutJS.require("JSON");
var ReferencedProperty = aboutJS.require("pageitem/referencedproperty.jsx").ReferencedPropertyConstructor;
var __project = "eurocash";
//var __libdir = "/projects/"+__project+"/resources/libraries"
//var __schema = getItemSchemas(__project);

id.counter = 0;
function id() {
    return function () { return id.counter++ }();
};

function detachProto(object, typeName) {
    var assignment = function (name) { return { __proto__: null, valueOf: function () { return name } } };
    Object.assign(object, assignment(typeName));
    for (p in object) {
        if (typeof object[p] === "object" && object[p] !== null) {
            detachProto.call(null, object[p], p);
            Object.assign(object[p], assignment((object[p]["name"] + "Schema" || p)))
        }
    }
    return object
};

function getItemSchemas(project) {
    var schemaPath = aboutJS.require.resolve("/projects/" + project + "/resources/pageitems/pageitem_schemas.json");
    var schemaString = aboutJS.utils.readFile(schemaPath);//, function(k,v){return aboutJS.utils.reviver(k,v)}
    var schema = JSON.parse(schemaString);
    detachProto(schema, project + " PageItems Schema")
    return schema //Object.assign(schema, {__proto__:null, valueOf:function(){return project+" PageItem schemas"}});
}

function _foreach(arraylike, callback) {
    for (pty in arraylike) {
        if (typeof arraylike[pty] !== "function") {
            callback(arraylike[pty], pty, arraylike);
        }
    }
}

function accessorToSpecifier(accessorString, parent) {
    // var __specifiers = JSON.parse(aboutJS.utils.readFile(__dirname+"/specifiers.json"));
    var _specifiers = JSON.parse(aboutJS.utils.readFile(__root + "/modules/pageitem/specifiers.json"));
    var tokens = Object.keys(_specifiers);
    var replacements = Object.values(_specifiers);
    var isRelativeSpecifier = false;
    var _string = accessorString;
    if (_string.charAt(0) === ".") {
        isRelativeSpecifier = true;
        _string = _string.substring(1);
    };

    tokens.forEach(function (e, i) {
        _string = _string.replace(RegExp(e, "gmi"), replacements[i]);
    });

    if (isRelativeSpecifier) { _string = parent + _string; };
    return _string;
}

    function createReferences(parent, schemaName){
        var _itemSchema = getItemSchemas(__project)[schemaName];
        var _refCount = _itemSchema.referencesCount;
        var _arr = new Array(_refCount);
        var _parentSpecifier = accessorToSpecifier("app.activeDocument.pageItems.itemByName(\""+parent.assetName+"\")");
        _arr.forEach(function(e,i){
            var _currentProperty = _itemSchema.referencedProperties[i];
            parent[_currentProperty.name] = new ReferencedProperty(accessorToSpecifier(_currentProperty.specifier, _parentSpecifier),_currentProperty.mutator, _currentProperty.stringifier);
        })
    }
   
    function AboutItem(schemaName) {

        this.isConstructed = false;
        this.typeName = schemaName;
        this.uid = id();
        this.assetName = this.typeName + "_" + this.uid;

        createReferences(this, this.typeName);
       
    };

    AboutItem.prototype.__proto__ = null;
    AboutItem.prototype.toString = function () { return "[aboutJS PageItem]" };

    AboutItem.prototype.placeItem = function(){
        var _schema = getItemSchemas(__project)[this.typeName];
        var _lib = 0; //TODO
    }

    //TODO  - refproperty["*"] - odpal funckję na obiekcie odniesienia
    //      - placeitem
    //      - storeitem
    //      - putdata + schema do data/moduł do dataSet

//module.exports.aboutItem = AboutItem;
