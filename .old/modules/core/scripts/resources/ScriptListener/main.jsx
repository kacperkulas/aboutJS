function getKeyboardState(_evnt) {
    _evnt.parent.sleep = 100;
    var _shift, _ctrl, _alt, _key, _env, _combo;
    _env = ScriptUI.environment.keyboardState;
    (_env.shiftKey == true) ? _shift = "Shift+" : _shift = "";
    (_env.ctrlKey == true) ? _ctrl = "Ctrl+" : _ctrl = "";
    (_env.altKey == true) ? _alt = "Alt+" : _alt = "";
    _key = _env.keyName;

    _combo = _shift + _ctrl + _alt + _key;

    if (combos.hasOwnProperty(_combo)) {
        _evnt.parent.sleep = 500;
        $.writeln(combos[_combo]);
    }

};