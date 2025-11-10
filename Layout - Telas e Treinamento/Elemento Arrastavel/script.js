function dragstart_handler(ev) {
    // Correção: O método é 'setData' com 's' minúsculo.
    ev.dataTransfer.setData("text/plain", ev.target.id);
    ev.dataTransfer.effectAllowed = "move";
}

function dragover_handler(ev) {
    ev.preventDefault();
    ev.dataTransfer.dropEffect = "move";
}

function drop_handler(ev) {
    ev.preventDefault();
    // Correção: Use o mesmo tipo de dado definido em setData, ou seja, "text/plain".
    var data = ev.dataTransfer.getData("text/plain");
    // Correção: O método é 'appendChild' com 'C' maiúsculo.
    ev.target.appendChild(document.getElementById(data));
}