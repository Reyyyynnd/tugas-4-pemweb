function myGame() {
    let nama = prompt("Siapa namamu?");
    alert("Halo " + nama + ", selamat datang di game sederhana!");

    let skor = 0;
    let percobaan = 0;

    while (true) {
        let lanjut = confirm("Lanjutkan Bermain?");
        if (lanjut == true) {
            percobaan++;

            let quest1 = prompt("2 + 2 = ?");
            if (parseInt(quest1) === 4) {
                alert("Benar!");
                skor++;
            } else {
                alert("Salah!");
                break;
            }

            let quest2 = prompt("9 * 12 = ?");
            if (parseInt(quest2) === 108) {
                alert("Hebat, benar lagi!");
                skor++;
            } else {
                alert("Salah!");
                break;
            }

            let quest3 = prompt("√144 = ?");
            if (parseInt(quest3) === 12) {
                alert("Keren, kamu naik level!");
                skor++;
            } else {
                alert("Salah!");
                break;
            }

        } else {
            alert("Kamu berhenti bermain.");
            break;
        }
    }

    alert("Game selesai, " + nama + 
          ". Skor kamu: " + skor + 
          " dari " + percobaan*3 + " pertanyaan.");
}
