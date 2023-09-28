//#targetengine "aboutJS"
//@include "system.jsx"

var aboutJS = (function(){
    var api = new Object.EMPTY("aboutJS Framework Object");
    api.modules = require.cache;
    api.require = require;
    
    return api;
})()