var defaults = new Object.EMPTY("UserInterface Defaults");

defaults.window = new Object.EMPTY("Window Defaults");
defaults.container = new Object.EMPTY("Container Defaults");
defaults.group = new Object.EMPTY("Group Defaults");
defaults.label = new Object.EMPTY("label Defaults");
defaults.control = new Object.EMPTY("Control Defaults");

defaults.lineHeight = 30;

defaults.window.width = 350;
defaults.window.height = 150;
defaults.window.name = "| aboutJS | PageItem Editor |";
defaults.window.margins = 10;
defaults.window.spacing = 10;
defaults.window.alignChildren = ["left", "top"];
defaults.window.orientation = "column";
defaults.window.type = "dialog";

defaults.container.width = 350;
defaults.container.height = 150;
defaults.container.margins = 10;
defaults.container.spacing = 10;
defaults.container.alignChildren = ["left", "top"];
defaults.container.orientation = "column";

defaults.group.orientation = "row";
defaults.group.alignChildren = ["left", "center"];
defaults.group.spacing = 10;
defaults.group.margins = 0;

defaults.label.width = 70;

defaults.control.width = 250;
defaults.control.alignment = ["left", "fill"];

module.exports = defaults;