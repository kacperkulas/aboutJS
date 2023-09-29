var self = window.labels.add("statictext", undefined, undefined, {name: "droptextLabel"}); 
self.text = element.parameters[0]; 
self.preferredSize.width = 100; 
self.preferredSize.height = 30; 
self.justify = "right"; 

element.endpoints.text = self.text;