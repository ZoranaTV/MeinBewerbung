// Dark Mode Umschalter
const themeButton = document.querySelector('#theme-btn');

themeButton.addEventListener('click', function() {
    //Klasse 'dark-mode' am Body hinzufügen oder entfernen
    document.body.classList.toggle('dark-mode');

    //Button-Text dynamisch anpassen
    if (document.body.classList.contains('dark-mode')) {
        themeButton.textContent = "Light Mode";
    } else {
        themeButton.textContent = "Dark Mode";
    }
});

// Projekt-Details Ein- und Ausklappen 
const detailButtons = document.querySelectorAll('.details-btn');

detailButtons.forEach(function(button) {
    button.addEventListener('click', function() {
        //Das nächste Element nach dem Button finden (den Detail-Text)
        const detailsText = button.closest('.projekt-karte').querySelector('.projekt-details');
        detailsText.classList.toggle('versteckt');
        
        //Button-Beschriftung ändern 
        if (detailsText.classList.contains('versteckt')) {
            button.textContent = "Technische Details anzeigen"; 
        } else {
            button.textContent = "Details ausblenden";
        }
    });
});

// E-Mail in die zwischenablage kopieren
const copyButton = document.querySelector('#copy-btn');
const emailText = document.querySelector('#email-text');
const statusText = document.querySelector('#copy-status');

copyButton.addEventListener('click', function() {
    const emailAdresse = emailText.textContent;
    navigator.clipboard.writeText(emailAdresse);
    statusText.textContent = "Kontakt wurde kopiert!";

    setTimeout(function() {
        statusText.textContent = "";
    }, 3000);
});

//Aktuelles Jahr Automatisch im Footer Anzeigen
document.querySelector('#jahr').textContent = new Date().getFullYear();

//Aktiven Navigationslink beim Klicken Hervorheben
const navLinks = document.querySelectorAll('.nav-links a');

navLinks.forEach(function(link) {
    link.addEventListener('click', function() {
        //Zuerst bei allen Links die Markierung entfernen
        navLinks.forEach(function(item) {
            item.classList.remove('active-link');
        });
        //Dann nur dem geklickten Link die Klasse hinzufügen
        link.classList.add('active-link');
    });
});