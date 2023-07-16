
function UserInterface(){
    this.currentIndex = 0;
    this.window = undefined;
    this.container = undefined;
    this.controlGroups = [];
    this.controls = [];
    this.input = [];
    this.output = [];
    this.isReady = false;
}

UserInterface.prototype = aboutJS.utils.emptyObject("[object UserInterface]");



var UI = (function () {
    var currentIndex = 0;
    var launched = false;
    var window = undefined;
    var container = undefined;
    var controlGroups = [];
    var controls = [];
    var input = [];
    var output = [];
    var ready = false;
    var data = undefined;
    var activeControl = undefined;

    function _window(name) {
        window = new Window("dialog");
        window.text = name;
        window.orientation = "column";
        window.alignChildren = ["center", "top"];
        window.spacing = 10;
        window.margins = 16;
        // window.onShow = function(){
        //     if(launched == true){
        //         window.close();
        //     }else{
        //         launched = true;
        //     }
        // }
    };

    function _panel(name) {
        container = window.add("panel", undefined, undefined, { name: "container" });
        container.text = name;
        container.orientation = "column";
        container.alignChildren = ["left", "top"];
        container.spacing = 10;
        container.margins = 10;
    };

    function _group() {
        var controlsGroup = container.add("group", undefined, { name: "controlsGroup_" + currentIndex });
        controlsGroup.orientation = "row";
        controlsGroup.alignChildren = ["left", "center"];
        controlsGroup.spacing = 10;
        controlsGroup.margins = 0;
        controlGroups.push(controlsGroup);
    };

    function _label(text) {
        var label = controlGroups[currentIndex].add("statictext", undefined, undefined, { name: "label_" + currentIndex, multiline: true });
        label.text = text;
        label.preferredSize.width = 70;
        label.justify = "center";
    }

    function _singleline(text) {
        var control = controlGroups[currentIndex].add('edittext {properties: {name: "control_' + currentIndex + '", multiline: false}}');
        control.preferredSize.width = 250;
        control.alignment = ["left", "fill"];
        control.text = text;
        input.push(text);
        controls.push(control);
    };

    function _multiline(text) {
        var control = controlGroups[currentIndex].add('edittext {properties: {name: "control_' + currentIndex + '", multiline: true}}');
        control.preferredSize.width = 250;
        control.preferredSize.height = 70;
        control.alignment = ["left", "fill"];
        control.text = text;
        input.push(text);
        controls.push(control);
    };

    function _getNextIndex() {
        currentIndex++;
        return currentIndex;
    };

    function _iterateControls(target) {
        var index = controls.indexOf(target);
        target.onDeactivate = function () {
            if (index != controls.length - 1) {
                output[index] = target.text;
            }else{
                output[index] = target.text;
                window.close();
            }
        }
    }


    function _getControlValues(target) {
        target.onClose = function () {
            controls.forEach(function(e,i){
                output[i] = e.text
            })
        }
    }

    function create() {
        destroy();
        var lbls = data.labels;
        var ctrls = data.types;
        var cnt = data.contents;
        var wName = data.windowname;
        var piName = data.pageitem;

        _window(wName);
        _panel(piName);
        ctrls.forEach(function (e, i) {
            currentIndex = i;
            _group();
            _label(lbls[i]);
            switch (e) {
                case "singleline":
                case "s":
                    _singleline(cnt[i]);
                    break;
                case "multiline":
                case "m":
                    _multiline(cnt[i]);
                    break;
            };
            input.push(cnt[i]);
            _iterateControls(controls[i]);
        });
        controls[0].active = true;
        _getControlValues(window);
        ready = true;
    };

    function run() {
        if (ready == false && typeof data != "undefined") {
            create();
        } else if (ready == false && typeof data == "undefined") {
            return false
        };
        window.show();
        window = null;
        //destroy();
        rtn.output = output;
        return rtn.output;
    };

    function destroy() {
        currentIndex = 0;
        window = undefined;
        container = undefined;
        controlGroups = [];
        controls = [];
    };

    function setup(dataArg) {
        if (dataArg.constructor.name == "String") {
            data = UIData.parse(dataArg);
            rtn.data = data;
            return true;
        };

        if (dataArg.constructor.name == "UIData") {
            data = dataArg;
            rtn.data = data;
            return true;
        };

        return false;
    }

    function compose(uidata){
        if((!!data&&!!uidata)==false){
            aboutJS.log(["Warning: Cannot compose Interface."], ["UIData object or stringified resources were not"], ["passed either by parameter or UI.setup()."]);
            return false
        }
        var _data = (typeof uidata == "undefined")?data:uidata;
        setup(_data);
        create();
        return true;
    }

    var rtn = aboutJS.utils.emptyObject("User Interface");
    rtn.create = create;
    rtn.run = run;
    rtn.destroy = destroy;
    rtn.data = data;
    rtn.setup = setup;
    rtn.compose = compose;
    return rtn;

})();

function UIControls(type, label, content){
    this.type = type;
    this.label = label;
    this.content = content;
}

UIControls.add = function(args){
    if(args instanceof Array){
        
    }
}

UIControls.prototype = aboutJS.utils.emptyObject("[object UIControls]");
UIControls.prototype.add = function(args){
    
}

function UIData(t, l, c, p, w) {
    this.types = t;
    this.labels = l;
    this.contents = c;
    this.pageitem = p;
    this.windowname = w;
};

UIData.prototype.__proto__ = null;
UIData.prototype.toString = function () { return "UIData" };
UIData.prototype.constructor = UIData;
UIData.parse = function (string) {
    var t, l, c, p, w;
    var entries = string.split("<e>");
    entries.forEach(function (e) {
        var record = e.split(":");
        switch (record[0]) {
            case "t":
                t = record[1].split("<s>");
                break;
            case "l":
                l = record[1].split("<s>");
                break;
            case "c":
                c = record[1].split("<s>");
                break;
            case "p":
                p = record[1];
                break;
            case "w":
                w = record[1];
                break;
        }
    })
    return new UIData(t, l, c, p, w);
}

var symbols = aboutJS.utils.emptyObject("UI Graphic Symbols");
symbols.x = "\u274E";


module.exports.UI = UI;
module.exports.UIData = UIData;

 /*
  Code for Import https://scriptui.joonas.me — (Triple click to select): 
  {"activeId":0,"items":{"item-0":{"id":0,"type":"Dialog","parentId":false,"style":{"enabled":true,"varName":"window","windowType":"Dialog","creationProps":{"su1PanelCoordinates":false,"maximizeButton":false,"minimizeButton":false,"independent":false,"closeButton":true,"borderless":false,"resizeable":false},"text":"PageItem editor | aboutJS","preferredSize":[0,0],"margins":16,"orientation":"column","spacing":10,"alignChildren":["center","top"]}},"item-1":{"id":1,"type":"Panel","parentId":0,"style":{"enabled":true,"varName":"container","creationProps":{"borderStyle":"etched","su1PanelCoordinates":false},"text":"ECDCenowka_","preferredSize":[0,0],"margins":10,"orientation":"column","spacing":10,"alignChildren":["left","top"],"alignment":null}},"item-2":{"id":2,"type":"Group","parentId":1,"style":{"enabled":true,"varName":"controlsGroup_0","preferredSize":[0,0],"margins":0,"orientation":"row","spacing":10,"alignChildren":["left","center"],"alignment":null}},"item-3":{"id":3,"type":"StaticText","parentId":2,"style":{"enabled":true,"varName":"label_0","creationProps":{"truncate":"none","multiline":false,"scrolling":false},"softWrap":false,"text":"Cena","justify":"center","preferredSize":[50,0],"alignment":null,"helpTip":null}},"item-4":{"id":4,"type":"EditText","parentId":2,"style":{"enabled":true,"varName":"control_0","creationProps":{"noecho":false,"readonly":false,"multiline":true,"scrollable":false,"borderless":false,"enterKeySignalsOnChange":false},"softWrap":false,"text":"","justify":"left","preferredSize":[250,0],"alignment":"fill","helpTip":null}},"item-5":{"id":5,"type":"Group","parentId":1,"style":{"enabled":true,"varName":"controlsGroup_0","preferredSize":[0,0],"margins":0,"orientation":"row","spacing":10,"alignChildren":["left","top"],"alignment":null}},"item-6":{"id":6,"type":"StaticText","parentId":5,"style":{"enabled":true,"varName":"label_1","creationProps":{"truncate":"none","multiline":false,"scrolling":false},"softWrap":false,"text":"Opis","justify":"center","preferredSize":[50,0],"alignment":null,"helpTip":null}},"item-7":{"id":7,"type":"EditText","parentId":5,"style":{"enabled":true,"varName":"control_1","creationProps":{"noecho":false,"readonly":false,"multiline":true,"scrollable":false,"borderless":false,"enterKeySignalsOnChange":true},"softWrap":false,"text":"","justify":"left","preferredSize":[250,70],"alignment":null,"helpTip":null}},"item-8":{"id":8,"type":"Group","parentId":1,"style":{"enabled":true,"varName":"controlsGroup_0","preferredSize":[0,0],"margins":0,"orientation":"row","spacing":10,"alignChildren":["left","center"],"alignment":null}},"item-9":{"id":9,"type":"StaticText","parentId":8,"style":{"enabled":true,"varName":"label_2","creationProps":{"truncate":"none","multiline":false,"scrolling":false},"softWrap":false,"text":"Uwagi","justify":"center","preferredSize":[50,0],"alignment":null,"helpTip":null}},"item-10":{"id":10,"type":"EditText","parentId":8,"style":{"enabled":true,"varName":"control_2","creationProps":{"noecho":false,"readonly":false,"multiline":true,"scrollable":false,"borderless":false,"enterKeySignalsOnChange":true},"softWrap":false,"text":"","justify":"left","preferredSize":[250,0],"alignment":"fill","helpTip":null}}},"order":[0,1,2,3,4,5,6,7,8,9,10],"settings":{"importJSON":true,"indentSize":false,"cepExport":false,"includeCSSJS":false,"showDialog":false,"functionWrapper":true,"afterEffectsDockable":false,"itemReferenceList":"path"}}
  */ 