module.exports.name = "Odłącz zasoby sieciowe";
module.exports.description = "Zmienia ściezkę dostępu do wszystkich łącz w dokumencie - inDesign przestaje wtedy sprawdzać status łącz podczas pracy na dokumencie."

app.select(app.activeWindow.activePage.pageItems.everyItem().getElements());