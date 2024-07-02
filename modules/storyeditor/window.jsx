var window = new Window("palette", undefined, undefined, { independent: true, resizeable: true });
window.text = "aboutJS Edytor Tekstów";
window.preferredSize.width = 500;
window.preferredSize.height = 200;
window.orientation = "column";
window.alignChildren = ["fill", "top"];
window.spacing = 10;
window.margins = 16;
// itempanel
// ======
var itempanel = window.add("panel", undefined, undefined, { name: "itempanel" });
itempanel.text = "Brak zaznaczenia";
itempanel.orientation = "row";
itempanel.alignChildren = ["fill", "center"];
itempanel.spacing = 10;
itempanel.margins = 10;

var input = itempanel.add('edittext {properties: {name: "input", multiline: true, scrollable: true, wantEnter: true, enabled: false}}');
input.text = "aboutJS Story Editor v1.0";
input.preferredSize.width = 400;
input.preferredSize.height = 150;
input.alignment = ["center", "fill"];
input.addEventListener("keyup", kbdHandler);

function clr(){
    window.itempanel.text = "Brak zaznaczenia"
    window.input.text = String.EOS;
}

function put(paneltxt, inputtxt){
    window.itempanel.text = paneltxt |  window.itempanel.text
    window.input.text = inputtxt| window.input.text;
};

function apnd(str){
    window.input.text = window.input.text.replace(String.EOS, "") + str.addControlCharacters();
}

function dltlast(){
    window.input.text = window.input.text.replace(/.\uFE5F$/gi, "\uFE5F");
}

function kbdHandler(keypress){
    if(!(keypress instanceof UIEvent)){return};
    switch(keypress.keyName){
        case "Enter":
            switch(true){
                case (keypress.ctrlKey && keypress.shiftKey):
                    //commit
                    clr();
                    return
                case keypress.shiftKey:
                    apnd("\n")
                    return
                
            }
    }
}

module.exports.window = window;
module.exports.put = put;

