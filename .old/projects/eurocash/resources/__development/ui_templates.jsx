

var InterfaceManager = (function () {
    var _debugStartTime = Date.now();
    var _debug = aboutJS.config.aboutJS.debugMode;
    var _debugCache = [];
    _debugCache[0] = new String("InterfaceManager started")
    function _debugClearCache() {

    };

    function _d() {
        if(!(_debug)){
            return;
        };
        var _t = Date.now();
        var _dt = _t-_debugStartTime;
        var _a = Array.prototype.join.call(arguments, " ");
        var _m = "  ^ "_dt.toString() + " ms: " + _a + "\n";
        _debugStartTime = _t;
        return $.writeln(_m);
    }

    var _config = aboutJS.config.indesign.elementEditorUI;
    var requestID = 0
    var pageItemID;
    var currentProperty;
    var currentNamePrefix;

    var Constructors = {
        L_TEXT_SINGLE: ["statictext", undefined, undefined, { name: currentNamePrefix + "_label_" + requestID }]   
        C_TEXT_SINGLE: ["group", undefined, { name: currentNamePrefix + "_controls_" + requestID }],

    };

    var currentWindowCache = [];
    var currentPageItemCache = [];

    function clearCache(cache){
        var _l;
        switch(cache){
            case "window":
                _l = currentWindowCache.length;
                currentWindowCache = [];
                break;
            case "pageitem":
                _l = currentPageItemCache.length;
                currentPageItemCache = [];
                break;
        }
        return _d("cleared ", _l, "elements of ", cache, "cache");
    }

    var editorWindow = function createEditorWindow(){
        var win = new Window("palette", undefined, undefined, { minimizeButton: true });
        win.text = "aboutJS | Edycja Elementu";
        win.preferredSize.width = _config.windowWidth;
        win.orientation = "row";
        win.alignChildren = ["center", "top"];
        win.spacing = _config.spacing;
        win.margins = _config.margins;

      
        var panel1 = win.add("panel", undefined, undefined, { name: "editorPanel" });
        panel1.text = "";
        panel1.orientation = "column";
        panel1.alignChildren = ["left", "top"];
        panel1.spacing = win.spacing;
        panel1.margins = win.margins;

        var pg = panel1.add("group", undefined, { name: "controls" });
        pg.preferredSize.width = win.preferredSize.width-40;
        pg.orientation = "row";
        pg.alignChildren = ["left", "top"];
        pg.spacing = win.spacing;
        pg.margins = 0;

        var lg = PropertiesGroup.add("group", undefined, { name: "labels" });
        lg.preferredSize.width = 100;
        lg.orientation = "column";
        lg.alignChildren = ["left", "top"];
        lg.spacing = 10;
        lg.margins = 0;

        _d("created editor window object.")
        return win;
    }();

    function startSelectionListener(){

    };

    


}())



function InterfaceManager() {


};

InterfaceManager.prototype.addControl = function (identifier) {

};

InterfaceManager.prototype.createWindow = function (data) {

};

InterfaceManager.prototype.getPageItemValues = function (pageItem, managedKeys) {

};





