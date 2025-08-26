//logica do navigation bar

const menuList = document.querySelector("nav ul")

menuList.addEventListener("click", (event) => {
    const clickedMenuItem = event.target.closest("li");

    if(clickedMenuItem) {
        const activeMenuItem = menuList.querySelector(".active");
        if(activeMenuItem) {
            activeMenuItem.classList.remove("active");
        }

        clickedMenuItem.classList.add("active");
    };
});



//logica da barra de pesquisa

const searchInput = document.getElementById('search');

searchInput.addEventListener('input', (event) => {
    const value = formatString(event.target.value);

    const items = document.querySelectorAll('.lista-agendamentos .card-agendamento');
    const noResults = document.getElementById('no_results');

    let hasResults = false;

    if (value != '') {
    items.forEach(item => {
        const itemTitle = item.querySelector('.servico').textContent;
        const itemTitleSubtitle = item.querySelector('.profissional').textContent;


        if (formatString(itemTitle).indexOf(value) !== -1 
            || formatString(itemTitleSubtitle).indexOf(value) !== -1
        ) {
            item.style.display = 'flex';

            hasResults = true;
        } else {
            item.style.display = 'none';
        }
    })

    if (hasResults) {
        noResults.style.display = 'none';
    } else {
        noResults.style.display = 'block';
    }
  } else {
    items.forEach(item => item.style.display = 'flex');

    noResults.style.display = 'none';
  }
});

function formatString(value) {
    return value
        .trim()
        .toLowerCase() 
        .normalize('NFD') 
        .replace(/[\u0300-\u036f]/g, ''); 
}

document.addEventListener("DOMContentLoaded", function () {
    ScrollReveal().reveal('.card-agendamento', {
      origin: 'top',
      duration: 750,
      distance: '20%',
      easing: 'ease-out',
      interval: 200,
      opacity: 0,
      reset: false
    });
});