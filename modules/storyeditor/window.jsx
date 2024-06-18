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

input.onChanging = function(){
    module.exports.hasChanges = true;
}

window.onDeactivate = function(){
    StoryEditor.commitChanges();
}
function setName(name) {
    itempanel.text = name;
}

function clearName() {
    itempanel.text = "Brak zaznaczenia";
}

function setText(string) {
    input.text = string;
    input.enabled = true;
}

function clearText() {
    input.text = " ";
    input.enabled = false;
    module.exports.hasChanges = false;
}

    
module.exports.window = window;
module.exports.setName = setName;
module.exports.clearName = clearName;
module.exports.setText = setText;
module.exports.clearText = clearText;
module.exports.hasChanges = false;

