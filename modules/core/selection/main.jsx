var selection = (function(){
    var iface = aboutJS.utils.emptyObject("Selection Utilities");
    iface.firstItem = undefined;
    iface.lastItem = undefined;
    iface.items = [];
    iface.groups = [];
    iface.textframes = [];
    iface.rectangles = [];
    iface.editables = [];
    iface.links = [];
    iface.graphics = [];

    function _update(){
        var _s = app.documents[0].selection;
        if(_s.length == 0){
            for(var key in iface){
                if(key !== "toString" && key !== "update"){
                    (iface[key] instanceof Array) ? iface[key] = [] : iface[key] = undefined;
                }
            };
            return;
        }
        iface.firstItem = _s[0];
        iface.lastItem = _s[_s.length-1];
        iface.items = _getAllComponents([_s].flatten());
        iface.editables = iface.items.map(function(e){if(e instanceof Group){return null}else{return e}}).nonEmpty();
        iface.groups = iface.items.map(function(e){if(e instanceof Group){return e}else{return null}}).nonEmpty();
        iface.rectangles = iface.items.map(function(e){if(e instanceof Rectangle){return e}else{return null}}).nonEmpty();
        iface.textframes = iface.items.map(function(e){if(e instanceof TextFrame){return e}else{return null}}).nonEmpty();
        iface.graphics = iface.rectangles.map(function(e){if(e.allGraphics.length > 0){return e.allGraphics}else{return null}}).nonEmpty();
        iface.links = iface.graphics.map(function(e){if(e.itemLink instanceof Link){return e.itemLink}else{return null}}).flatten().nonEmpty();
    };

    function _removeHandlers(){
        try{
            var h1 = app.removeEventListener(Event.AFTER_SELECTION_ATTRIBUTE_CHANGED, _update);
            var h2 = app.removeEventListener(Event.AFTER_SELECTION_CHANGED, _update);
            return h1&&h2;
        }catch(err){
            return $.writeln(err.message);
        }
    };

    function _addHandlers(){
        _removeHandlers();
        var h1 = app.addEventListener(Event.AFTER_SELECTION_ATTRIBUTE_CHANGED, _update);
        var h2 = app.addEventListener(Event.AFTER_SELECTION_CHANGED, _update);
        return !!h1&&!!h2
    }

    function _getAllComponents(array) {
        var sel = array.map(function(e){return [e, e.allPageItems]}).flatten().unique().nonEmpty();
        return sel;
    };

    _addHandlers();
    return iface;    
})();

module.exports = selection;