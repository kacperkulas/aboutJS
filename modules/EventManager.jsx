//@include "./imports.jsx"

function EventManager(){
    return EventManagerConstructor(arguments);
};

function EventManagerConstructor(){
    this.enabledEvents = undefined;
    this.eventHandlers = undefined;

    function loadHandler(eventName)

    this.addListener = function(target, eventName, handler){
        
        function checkAvailable(name){
            if(!AboutAd.config.events.enabled.includes(name)){
                return false;
            };
            return true;
        };

    }
}

//app.addEventListener(type, handler, undefined);