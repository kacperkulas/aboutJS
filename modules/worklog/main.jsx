function Worklog() { };


Worklog.file = File(__local + "/worklog.txt");
Worklog.listeners = [];

Worklog.events = new Object.EMPTY("managed Events");

Worklog.events.document = new Object.EMPTY("managed Document events");
Worklog.events.document.afterSave = "Zapis dokumentu.";
Worklog.events.document.afterSaveAs = "Zapis nowego dokumentu.";
Worklog.events.document.afterExport = "Eksport dokumentu.";
Worklog.events.document.afterOpen = "Otwarcie dokumentu.";
Worklog.events.document.beforeClose = "Zamknięcie dokumentu.";

Worklog.events.app = new Object.EMPTY("managed Application events");
Worklog.events.app.beforeOpen = "Otwarcie dokumentu."; //tyczy się dokumentu!
Worklog.events.app.beforeQuit = "Koniec pracy aplikacji.";

Worklog.writeRecord = function (data) {
    Worklog.file.open("a");
    Worklog.file.writeln(data);
    return Worklog.file.close()
};

Worklog.init = function(){
    Worklog.writeRecord(["\n"+date(),"Adobe InDesign", "Początek pracy aplikacji."].join("\t"));
    addApplicationListeners();
    return true
};

function addDocumentListeners(document) {
    for (var event in Worklog.events.document) {
        if(event == "toString"){
            continue;
        }
        var listenerName = "worklog-listener-d_" + event;
        if (document.eventListeners.itemByName(listenerName).isValid == true) {
            continue;
        };
        var handler = function (event) {
            Worklog.writeRecord([date(), event.parent.name, Worklog.events.document[event.eventType]].join("\t"));
        };
        document.eventListeners.add(event, handler, false, { name: listenerName });
    }
};

function addApplicationListeners(){
    for (var event in Worklog.events.app){
        if(event == "toString"){
            continue;
        }
        var listenerName = "worklog-listener-a_" + event;
        if (app.eventListeners.itemByName(listenerName).isValid == true) {
            continue;
        };
        var handler = function (event) {
            if(event.eventType == "beforeOpen"){
                addDocumentListeners(event.target);
            }else{
                Worklog.writeRecord([date(), event.parent.name, Worklog.events.app[event.eventType]].join("\t"))
            };
        };
        app.eventListeners.add(event, handler, false, { name: listenerName });
    }
}


function date() {
    var D, Y, M, d, h, m, s, ms;
    D = new Date();
    Y = D.getFullYear();
    M = D.getMonth() + 1;
    d = D.getDate();
    h = D.getHours();
    m = D.getMinutes();
    s = D.getSeconds();
    ms = D.getMilliseconds();
    (s < 10) ? s = "0" + s.toString() : s = s;
    var result = [Y, M, d].join("/") + " " + [h, m, s].join(":") + "." + ms.toString();
    return result
};

module.exports = Worklog;