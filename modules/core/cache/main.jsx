aboutJS.require("polyfills");

function Cache(name){
    this.items = [];
    this.name = name;
    this.length = 0;
}

Cache.prototype.__proto__ = null;
Cache.prototype.toString = function(){return this.name.toTitleCase()+" Cache"};

Cache.prototype.add = aboutJS.utils.emptyObject("Cache element adders");
Cache.prototype.add.item = function(){
    var _item = new CacheItem();
    var _name = Array.prototype.shift.call(arguments);
    var _properties = Array.prototype.slice.call(arguments,1);
    if(_properties.constructor == )
}


function CacheItem(){
    this.index;
    this.name;
    this.description;
    this.parentCache;
    this.timestamp;
};

CacheItem.prototype.__proto__ = null;
CacheItem.prototype.toString = function(){return [this.name, ": CacheItem ", this.index, " of ", this.parentCache.toString()].join("")};
CacheItem.prototype.remove = function(){
    
}