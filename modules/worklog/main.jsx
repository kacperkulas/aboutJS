function Worklog(){};

Worklog.file = File(__local + "/worklog.txt");
Worklog.listeners = [];

Worklog.writeRecord = function(data){
    Worklog.file.open("a");
    Worklog.file.writeln(data);
    return Worklog.file.close()
};

function record(msg){
    var message = [date(), app.activeDocument.]
}

function h_DocumentOpen(){
    
}
function h_DocumentClose(){

}
function h_AppOpen(){
    
}
function h_AppClose(){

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