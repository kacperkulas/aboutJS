function EventHandler(){
    return EventHandlerConstructor();
};

function EventHandler(target, event, fnc){
    return EventHandlerConstructor(target, event, fnc);
}

function EventHandlerConstructor(){
    this.name = undefined;
    this.target = undefined;
    this.event = undefined;
    this.enabled = undefined;
    this.logging = {
        enabled : false,
        message : undefined
    };
    this.function = undefined;
    this.exists = undefined;

    function set(property, value){
        this[property] = value;
        return
    };

    function checkEvent(name){
        //Object.toArray() polyfill może?
    }

    switch(arguments.length){
        case 0:
            return this;
        default:
            set(this.target, arguments[0]);
            set(this.event, arguments[1]);
            set(this.function, arguments[2]);
    }
    
}