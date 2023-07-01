function historyAddEditionRecord(pageitem, previousValue, currentValue){
    var message = [getDate(), getUser(), getPage(pageitem, pageitem.constructor.name, removeInterpunction(previousValue), removeInterpunction(currentValue))].join("\t");
    var file = historyGetFile();
    file.open("a");
    var state = file.write(message+"\n");
    file.close();
    return state;
};

function historyGetFile(){
    var path = File(app.documents[0].fullName).parent.fullName;
    var name = app.documents[0].name.split(".")[0] + "_history.txt"
    var historyFile = File(path+"/"+name);
    if(historyFile.exists){
        return historyFile
    }else{
        historyFile.open("w");
        historyFile.write("DATE\tUSER\tPAGE/SPREAD\tITEM\tLAST VALUE\tCURRENT VALUE\n");
        historyFile.close();
        return historyFile;
    };
}

function getUser(){
    return aboutJS.config.user.name;
};

function removeInterpunction(string){
    return string.replace(/\n/gm, "<n>").replace(/\r/gm, "<r>").replace(/\t/gm, "<t>");
}

function getDate(){
        var D,Y,M,d,h,m,s,ms;
        D = new Date();
        Y = D.getFullYear();
        M = D.getMonth()+1;
        d = D.getDate();
        h = D.getHours();
        m = D.getMinutes();
        s = D.getSeconds();
        ms = D.getMilliseconds();
        (s<10) ? s="0"+s.toString() : s=s;
        var result = [Y,M,d].join("/") + ", " + [h,m,s].join(":") + "." + ms.toString();
        return result
};

function getPage(pageitem){
    if(!!pageitem.parentPage.documentOffset==false){
        return pageitem.parent.index+1;
    }else{
        return pageitem.parentPage.documentOffset+1
    }
}

module.exports.historyWrite = historyAddEditionRecord;