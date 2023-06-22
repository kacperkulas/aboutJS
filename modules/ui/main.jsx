function UIWindow(windowName, containerText) {

    this.window = new Window("dialog");
    this.window.text = windowName;
    this.window.orientation = "column";
    this.window.alignChildren = ["center", "top"];
    this.window.spacing = 10;
    this.window.margins = 16;

    this.container = this.window.add("panel", undefined, undefined, { name: "container" });
    this.container.text = containerText;
    this.container.orientation = "column";
    this.container.alignChildren = ["fill", "top"];
    this.container.spacing = 10;
    this.container.margins = 10;

    this.labels = [];
    this.controls = [];
   
};

function UIControls(target, properties){
    this.group = target.container.add("group", undefined, { name: "UIControls Group" });
    this.group.orientation = "row";
    this.group.alignChildren = ["left", "top"];
    this.group.spacing = 10;
    this.group.margins = 0;

    this.label = this.group.add("statictext", undefined, undefined, { name: "textLabel" });
    this.label.text = "";
    this.label.preferredSize.width = 30;

    this.controls = this.container.add(properties.constructorString);
    this.controls.text = "";
    this.controls.preferredSize.width = 256;
    this.controls.alignment = ["left", "center"];

    if(typeof properties !== "undefined" && typeof properties == "object"){
        Object.entries(properties).forEach(function(e,i,t){
            if(Object.prototype.hasOwnProperty.call(Object.prototype, e[0]) == false){
                this[e[0]] = e[1];
            }
            return;
        })
    };

    target.labels.push(this.label);
    target.controls.push(this.controls);
};
function UI(){
    
}