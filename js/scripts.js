// Navigasi antarhalaman: tampilkan satu .page sesuai tautan nav yang diklik
function showPage(id) {
    var allpage = document.querySelectorAll(".page");
    for (var i = 0; i < allpage.length; i++) {
        allpage[i].style.display = "none";
        if (allpage[i].id === id) {
            allpage[i].style.display = "inline-block";
        }
    }
}

var navlinks = document.querySelectorAll(".nav a");
for (var i = 0; i < navlinks.length; i++) {
    navlinks[i].addEventListener("click", function (event) {
        event.preventDefault();
        showPage(this.getAttribute("href").substring(1));
    });
}

// halaman yang tampil saat situs pertama kali dibuka
showPage("about");
