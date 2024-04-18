function getAllPageItems() {
    if (this == $.global) {
        return null;
    } else {
        return [this, this.allPageItems].nonEmpty();
    }
};

function getAllPageItemsRecursively() {
    var _all = getAllPageItems.call(this);
    return _all.map(function (item) {
        return getAllPageItems.call(item);
    }).flatten().unique()
}

function getAllTexts() {
    var items = getAllPageItemsRecursively.call(this);
    return items.map(function (item) {
        if (item.hasOwnProperty("texts")) {
            return item.texts.everyItem().getElements();
        } else {
            return null
        }
    }).nonEmpty().flatten().unique();
}


function getAllCells() {
    var items = getAllPageItemsRecursively.call(this);
    return items.map(function (item) {
        if (item.hasOwnProperty("tables")) {
            return item.tables.everyItem().getElements().map(function (table) {
                return table.cells.everyItem().getElements();
            })
        } else {
            return null
        }
    }).nonEmpty().flatten().unique();
}

function getAllTextItems() {
    var _this = this;
    var cells = getAllCells.call(_this),
        texts = getAllTexts.call(_this);

    var result = [cells, texts].flatten().nonEmpty();
    if (result.unique()[0] == null) {
        return null
    } else {
        return result
    }
}

function getParagraphs() {
    var _this = this;
    var textItems = getAllTextItems.call(_this);
    var paras = textItems.map(function (item) {
        return item.paragraphs.everyItem().getElements();
    }).flatten();

    return paras;
}

function getParagraphsContents(){
    var _this = this;
    var pgraphs = getParagraphs.call(_this);
//TODO:
//złóż tabele [[label, data], [label, data]], odpal ui i wrzuc wartosci, onclose - wartosci z ui do obiektu i elo
}