
function hideAll() {
    document.getElementById("submenu1").style.visibility = "hidden";
    document.getElementById("submenu2").style.visibility = "hidden";
    document.getElementById("submenu3").style.visibility = "hidden";
    document.getElementById("submenu4").style.visibility = "hidden";
}

function first() {
    hideAll();
    document.getElementById("submenu1").style.visibility = "visible";
}

function second() {
    hideAll();
    document.getElementById("submenu2").style.visibility = "visible";
}

function third() {
    hideAll();
    document.getElementById("submenu3").style.visibility = "visible";
}

function fourth() {
    hideAll();
    document.getElementById("submenu4").style.visibility = "visible";
}

function info(field) {
    alert(
        "Вы выбрали поле: " + field +
        "\nДанные студента, создавшего страницу:" +
        "\nФамилия: Юсупова" +
        "\nИмя: Диана" +
        "\nОтчество: Вадимовна"
    );
}
