var Geometry = require.local("geometry");

function ModuleItem(referenceGroup){
    this.container = referenceGroup;
    this.pageitems = this.container.pageItems.everyItem().getElements();
    this.components = this.container.allPageItems;
    this.geometry = new Geometry(this.container);
    
}