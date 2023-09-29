window.defaults = ["aboutJS | Edycja elementu", "Właściwości"]

var win = window.elements[0] = new Window("palette", undefined, undefined, { minimizeButton: true });
        win.text = window.parameters[0];
        win.preferredSize.width = config.windowWidth;
        win.orientation = "row";
        win.alignChildren = ["center", "top"];
        win.spacing = config.spacing;
        win.margins = config.margins;

      
var panel1 = window.elements[1] = win.add("panel", undefined, undefined, { name: "panel" });
        panel1.text = window.parameters[1];
        panel1.orientation = "column";
        panel1.alignChildren = ["left", "top"];
        panel1.spacing = win.spacing;
        panel1.margins = win.margins;

var pg = window.elements[2] = panel1.add("group", undefined, { name: "elem" });
        pg.preferredSize.width = win.preferredSize.width-40;
        pg.orientation = "row";
        pg.alignChildren = ["left", "top"];
        pg.spacing = win.spacing;
        pg.margins = 0;

var lg = window.elements[3] = pg.add("group", undefined, { name: "labels" });
        lg.preferredSize.width = 100;
        lg.orientation = "column";
        lg.alignChildren = ["left", "top"];
        lg.spacing = config.spacing;
        lg.margins = 0;
        
var cg = window.elements[4] = pg.add("group", undefined, {name: "controls"}); 
        cg.preferredSize.width = 450; 
        cg.orientation = "column"; 
        cg.alignChildren = ["right","center"]; 
        cg.spacing = config.spacing; 
        cg.margins = config.margins; 

        //_d("created editor window object.")
//window.elements[0]
window.labels = lg;
window.controls = cg;
//window.show = window.elements[0].show.call(window);
//window.close = window.elements[0].close.call(window);


        