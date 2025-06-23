function toggleDropdown(event) {
    // Impede o link de ser seguido ao clicar no botão
    event.preventDefault();
    var dropdownContent = event.target.nextElementSibling;

    // Alterna a visibilidade do submenu
    dropdownContent.style.display = (dropdownContent.style.display === 'block') ? 'none' : 'block';
}

// Fechar o dropdown se clicar fora
window.onclick = function (event) {
    if (!event.target.matches('.dropbtn')) {
        var dropdowns = document.getElementsByClassName("dropdown-content");
        for (var i = 0; i < dropdowns.length; i++) {
            var openDropdown = dropdowns[i];
            if (openDropdown.style.display === 'block') {
                openDropdown.style.display = 'none';
            }
        }
    }
}
function toggleMenu() {
    document.getElementById('menu').classList.toggle('show');
}

function toggleDropdown(event) {
    event.stopPropagation();
    const dropdownContent = event.currentTarget.querySelector('.dropdown-content');
    dropdownContent.classList.toggle('show');
}
