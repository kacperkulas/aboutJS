
function Collection(iterable){
    var _keys = [];
    var _values = [];
    var _items = [];
}

function CollectionIterator(collection, kind){
    var _index = 0;
    var collItrtrObj = {
        next : function next(){
            if(_index < collection.items.length){
                switch(kind){
                    case "keys" : return collection.keys()[_index++];
                    case "values" : return collection.values()[_index++];
                    case "keysandvalues" : return new Array().slice.call(collection.items()[_index++]);
                    default : throw new Error("TypeError - invalid iterator type.");
                }
            }
        },
        iterator : function iterator(){
            return this;
        },
        toString : function toString(){
            return "[object CollectionIterator]";
        }
    };

    return new Object(collItrtrObj);
};