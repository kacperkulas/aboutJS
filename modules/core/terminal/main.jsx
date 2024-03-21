var terminal = require.local("terminal/ui.jsx");

function TerminalCommand(string){
    this.message = string;
    this.flags = string.match(/\-\-w+/gmi);
    this.args
    this.payload = Function
}