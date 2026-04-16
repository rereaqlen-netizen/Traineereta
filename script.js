// Ambil semua artikel
let posts = document.querySelectorAll(".post");

posts.forEach(function(post) {

    let paragraphs = post.querySelectorAll(".post-content p");
    
    // sembunyiin semua paragraf kecuali pertama
    for (let i = 1; i < paragraphs.length; i++) {
        paragraphs[i].style.display = "none";
    }

    // buat tombol otomatis
    let btn = document.createElement("button");
    btn.innerText = "Baca Selengkapnya";
    btn.classList.add("btn-read");

    post.querySelector(".post-content").appendChild(btn);

    let isOpen = false;

    btn.addEventListener("click", function() {

        if (!isOpen) {
            // tampilkan semua paragraf
            paragraphs.forEach(function(p, index) {
                if (index > 0) {
                    p.style.display = "block";
                    p.style.opacity = "0";
                    
                    // animasi muncul
                    setTimeout(() => {
                        p.style.transition = "0.5s";
                        p.style.opacity = "1";
                    }, 50);
                }
            });

            btn.innerText = "Tutup";
            isOpen = true;

        } else {
            // sembunyiin lagi
            paragraphs.forEach(function(p, index) {
                if (index > 0) {
                    p.style.display = "none";
                }
            });

            btn.innerText = "Baca Selengkapnya";
            isOpen = false;
        }

    });

});