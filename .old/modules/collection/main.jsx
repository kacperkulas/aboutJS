aboutJS.require("polyfills")
var log = aboutJS.require("log");


/**
 * Description
 * @type {Collection};
 * @class 
 * @param {any} function(
 * @returns {any}
 */
var Collection = (function(){

    var iteratorIndex = 0;
    var items = [];


    function Collection() {
        this.length = items.length;
    };
    
    Collection.prototype.__proto__ = null;
    Collection.prototype.constructor = Collection;
    Collection.prototype.toString = function () {
        return "[object Collection]"
    }
    
    
    Collection.prototype.add = function add(item) {
        if (item.constructor === Array) {
            items.push.apply(items, item);
        }
        else {
            items.push(item);
        }
        this.length = items.length;
        return true;
    };
    
    Collection.prototype.remove = function remove(item) {
        var _index
        (item.constructor === Number) ? _index = item : _index = items.indexOf(item);
        if (_index == -1) {
            return false;
        }
        else {
            if (_index <= iteratorIndex && iteratorIndex != 0) {
                iteratorIndex = iteratorIndex - 1;
            };
            items.splice(_index, 1);
            this.length = items.length;
            return true;
        }
    };
    
    Collection.prototype.item = function item(index) {
        return items[index];
    };
    
    Collection.prototype.itemByName = function itemByName(name) {
        var results = [];
        items.forEach(function (e, i, t) {
            if (e.name == name) {
                results.push(e);
            };
            return e;
        })
        if (results.length == 1) {
            return results[0];
        };
        if (results.length == 0) {
            return undefined;
        }
        return results;
    };
    
    Collection.prototype.itemByID = function itemByID(id) {
        var results = [];
        items.forEach(function (e, i, t) {
            if (e.id == id) {
                results.push(e);
            };
            return e;
        })
        if (results.length == 1) {
            return results[0];
        };
        if (results.length == 0) {
            return undefined;
        }
        return results;
    };
    
    Collection.prototype.firstItem = function firstItem() {
        return items[0];
    };
    
    Collection.prototype.middleItem = function middleItem() {
        if (items.length % 2 == 0) {
            var i1, i2;
            i1 = (items.length / 2) - 1;
            i2 = (items.length / 2) + 1;
            return [items[i1], items[2]];
        }
        return items[((items.length - 1) / 2) + 1];
    };
    
    Collection.prototype.lastItem = function lastItem() {
        return items[items.length - 1];
    };
    
    function sequenceItem(s, i) {
        const FLAG = "NO_ITEM";
        if (typeof i == "undefined") { i = FLAG };
    
        if (iteratorIndex == items.length - 1 && s > 0) {
            log.write("Attempted to step over Collection's bounds [=>], returning null instead!");
            return null;
        }
        if (iteratorIndex == 0 && s < 0) {
            log.write("Attempted to step over Collection's bounds [<=], returning null instead!");
            return null;
        }
    
        iteratorIndex = iteratorIndex + s;
    
        if (i === FLAG) {
            if (iteratorIndex == 0 && s > 0) {
                return this.firstItem();
            }
            return items[iteratorIndex];
        }
    
        if (i !== FLAG && items.includes(i)) {
            var itemIndex = items.indexOf(i);
            return items[itemIndex + s];
        };
    };
    
    Collection.prototype.nextItem = function (item) {
        var direction = 1;
        return sequenceItem(direction, item);
    };
    
    Collection.prototype.previousItem = function (item) {
        var direction = -1;
        return sequenceItem(direction, item);
    };

    return new Collection;
});




module.exports = Collection;

