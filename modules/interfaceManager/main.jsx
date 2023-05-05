
/** 
 * @type {Singleton}
 * @module UIManager
 * @namespace aboutJS.modules
 * @description Menedżer interfejsu użytkownika. Tworzy interfejs edytorów na podstawie elementów zdefiniowanych w folderze /elements.
 */
var UIManager = (function () { //TODO zamienić na const

    aboutJS.require("polyfills");
    var Collection = aboutJS.require("collection");

    var JSON = aboutJS.require("JSON");
    var _debugStartTime = Date.now();
    var _debug = aboutJS.config.aboutJS.debugMode;
    var _debugCache = [];
    _debugCache[0] = new String("UIManager started")
    function _debugClearCache() {

    };

    function _d() {
        if (!(_debug)) {
            return;
        };
        var _t = Date.now();
        var _dt = _t - _debugStartTime;
        var _a = Array.prototype.join.call(arguments, " ");
        var _m = "  ^ " + _dt.toString() + " ms: " + _a + "\n";
        _debugStartTime = _t;
        return $.writeln(_m);
    }

    ////////////////////////////// ELEMENT ///////////////////////////////////// 
    
    /**
     * @classdesc Wrapper dla grup elementów ScriptUI działający na zasadzie modułu.
     * @type {UIElement}
     * @property {string} id - identyfikator nadawany na podstawie typu elementu i indeksu w cache
     * @property {string} label - identyfikator UIElementu etykiety, jeśli ten UIElement jest kontrolką.
     * @property {any{}} endpoints - obiekt służący do komunikacji między UIElement, UIEditorWindow i UIManagerem. Odpowiednik module.exports
     * @property {any[]} parameters - parametry konstruktora add() i wewnętrznych wartości elementów definiowane przez UIManagera.
     * @property {any[]} defaults - domyślne wartości powyższych parametrów, definiowane na poziomie UIElementu. 
     * @property {string[]} controlFlow - kolejność wprowadzania danych do automatycznej zmiany focusu przy "onChange".
     * @hideconstructor
     */
    function UIElement() {                                                      
        this.id = "";
        this.label = null;
        this.endpoints = {};
        this.parameters = [];
        this.defaults = [];
        this.controlFlow;
        this.window;
        this.endpoints.__proto__ = null;
        this.endpoints.toString = function () { return "User input values" };
    }
    UIElement.prototype.__proto__ = null;
    UIElement.prototype.toString = function () { return "[aboutJS UIElement]" };
    ////////////////////////////////////////////////////////////////////////////

    /**
     * @class UIEditorWindow
     * @classdesc Wrapper dla obiektu ScriptUIWindow zawierający elementy potrzebne do działania edytora elementów strony.
     */
    function UIEditorWindow() {
        this.cacheIndex;
        this.title;
        this.callbacks;
        this.defaults = [];
        this.elements = [];
        this.controlFlow = new Collection();
    };
   // UIEditorWindow.elements = [];
    UIEditorWindow.prototype.__proto__ = null;
    UIEditorWindow.prototype.toString = function () { return "[aboutJS UIEditorWindow]" };
    UIEditorWindow.prototype.show = function () { return this.elements[0].show() };
    UIEditorWindow.prototype.close = function () { return this.elements[0].close() };

    /**
     *Usuwa wszystkie elementy z okna edytora i z cache'a UIManagera. Nie usuwa samego okna.
     */
    UIEditorWindow.prototype.purge = function purge() { //FIXME
        this.labels.children.forEach(function (e, i, t) { this.labels.remove(e) });
        this.controls.children.forEach(function (e, i, t) { this.controls.remove(e) });
        this.elements.forEach(function (e, i, t) {
            var id = e.id;
            delete currentUICache[id];
        });
        this.elements = [];
    }

    /**
     *Zamyka, usuwa wszystkie elementy z okna i cache UIManagera oraz usuwa samo okno.
     *@returns {number} Zwraca ostatni dostępny indeks okna w cache, lub -1 jeśli cache jest puste.
     */
    UIEditorWindow.prototype.destroy = function destroy() {
        //this.purge();
        currentUICache.windows.splice(this.cacheIndex,1);
        return currentUICache.length-1
    }

    ////////////////////////////////////////////////////////////////////////////

    var config = aboutJS.config.indesign.elementEditorUI;
    var requestID = 0
    var pageItemID;
    var currentProperty;
    var currentNamePrefix;


    var currentUICache = {};
    currentUICache.__proto__ = null;
    currentUICache.toString = function () { return "UIElements cache" };
    currentUICache.nextIndex = 0;

    currentUICache.windows = [];
    


    var currentPageItemCache = [];


    function clearCache(cache) {
        var _l;
        switch (cache) {
            case "window":
                _l = currentUICache.length;
                currentUICache = [];
                break;
            case "pageitem":
                _l = currentPageItemCache.length;
                currentPageItemCache = [];
                break;
        }
        return _d("cleared ", _l, "elements of ", cache, "cache");
    }
/**
 *
 *@constructs UIEditorWindow
 * @param {string} type - Typ okna. Dostępne wartości: "editorwindow".
 * @return {number} Zwraca indeks pod którym okno zostało umieszczone w cache UIManagera.
 */
function createWindow(type, params) {
        var window = new UIEditorWindow();
        var parameters;
        if(params == undefined){window.parameters = window.defaults}else{window.parameters = params};
        var windowString = aboutJS.utils.readFile(aboutJS.require.resolve("interfaceManager/elements/" + type + ".jsx"));
        var windowWrapper = Function("config, callbacks, parameters", windowString);
        var callbacks = aboutJS.require("interfaceManager/callbacks.jsx");
        var index = currentUICache.windows.push(window)-1;
        window.cacheIndex = index;
        windowWrapper(config, callbacks, window.parameters, windowString);
        updateCurrentWindow(index);
        return index;
    };

    function purgeCache() {
        for (el in currentUICache) {
            if (currentUICache[el].constructor.name === "UIElement") {
                delete currentUICache[el]
            }
        }
        currentUICache.nextIndex = 0;
    };

    function purgeWindow(window) {
        window = window || currentUICache.windows[currentUICache.windows.length - 1];
        var _lbls, _ctrls;
        _ctrls = currentUICache[window].controls;
        _lbls = currentUICache[window].labels;
        for (var c = _ctrls.children.length - 1; c >= 0; c--) {
            _ctrls.remove(c);
        };
        for (var l = _lbls.children.length - 1; l >= 0; l--) {
            _lbls.remove(l);
        };
    };

    function purgeAll() {
        currentUICache.windows.forEach(function (e, i, t) {
            purgeWindow(e);
        });
        //currentUICache.windows=[];
        purgeCache();
    };

    function updateCurrentWindow(index) {
      api.currentWindow = currentUICache.windows[index];
    }

    function addElement(identifier, window, parameters) {
        window = window || currentUICache.windows[currentUICache.windows.length - 1];
        var element = new UIElement;
        //var elementString = aboutJS.utils.readFile(__dirname+"/elements/"+identifier+".jsx"); DEVELOPMENT - zamienić linię niżej, bo debugger nie rozumie względnej ścieżki
        var elementString = aboutJS.utils.readFile(__root + "/modules/interfaceManager/elements/" + identifier + ".jsx");
        //DEVELOPMENT Prawdopodobnie lepiej będzie tutaj rzucać Errorem niż pozwalać dalej działać.
        if (elementString == null) { return aboutJS.log(["UIElement", identifier, "could not be loaded."], ["Reason: element file does not exist in interfaceManager/elements."]) }
        var _ni = currentUICache.nextIndex.toString();
        element.id = identifier + _ni;
        element.parameters = parameters;
        if (parameters === undefined) { element.parameters = element.defaults };
        currentUICache[element.id] = element;
        var elementWrapper = Function("endpoints, window, identifier, parameters, config", elementString);
        elementWrapper(element.endpoints, window, element, element.parameters, config, elementString);
        window.controlFlow.add(element.controlFlow);
        return currentUICache[element.id];
    };


    /**
     *Dodaje grupy elementów interfejsu do aktualnego okna edytora lub okna o podanym indeksie. 
     *
     * @param {string} identifier - Identyfikator rodzaju UIElement (nazwa modułu zawierającego element)
     * @param {number} [window] - Indeks okna do którego mają zostać dodane elementy. (opcjonalny)
     * @param {*[]} labelParameters - Parametry używane przy tworzeniu etykiety grupy kontrolek.
     * @param {*[]} controlsParameters -  Parametry używane przy tworzeniu grupy kontrolek.
     * @return {*} 
     */
    function addControls(identifier, window, labelParameters, controlsParameters) {
        window = window || getCurrentWindow();
        var _ctrls = addElement(identifier, window, [controlsParameters]);
        var _labelID = _ctrls.label;
        if (_labelID !== null) {
            var _lbl = addElement(_labelID, window, [labelParameters]);
            //_lbl.endpoints.text = labelString;
        };
        currentUICache.nextIndex += 1;
        return _ctrls.endpoints;
    }

    function parseUI(data){

    }



    var api = {
        createWindow:createWindow,
        addControls:addControls,
        cache:currentUICache,
        currentWindow:undefined,
        purgeCache:purgeCache,
        purgeAll:purgeAll,
    }

    api.__proto__ = null;
    api.toString = function(){return "UIManager API"};

    return api;

}());

