document.addEventListener("DOMContentLoaded", function() {
    
    // Konfigurasi umum untuk grafik setengah lingkaran
    const chartConfig = (ctx, dataValues, colors) => {
        return new Chart(ctx, {
            type: 'doughnut',
            data: {
                datasets: [{
                    data: dataValues, 
                    backgroundColor: colors,
                    borderWidth: 0,
                    circumference: 180, 
                    rotation: 270       
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '75%', 
                plugins: {
                    tooltip: { enabled: false },
                    legend: { display: false }
                }
            }
        });
    };

    // Render Target Mingguan (Biru)
    const ctxWeekly = document.getElementById('weeklyChart').getContext('2d');
    chartConfig(ctxWeekly, [72, 28], ['#5c67f2', '#d9dbf9']);

    // Render Target Harian (Oranye)
    const ctxDaily = document.getElementById('dailyChart').getContext('2d');
    chartConfig(ctxDaily, [72, 28], ['#e88b60', '#fce5db']);
});

// Fitur Export ke Excel
function exportToExcel() {
    let tableElement = document.getElementById("laporanTable");
    let worksheet = XLSX.utils.table_to_sheet(tableElement);
    let workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Laporan Keuangan");
    XLSX.writeFile(workbook, "Laporan_HoDonuts_Signature.xlsx");
}


// --- FITUR MODAL DINAMIS UNTUK HARIAN & MINGGUAN --- //

// Variabel untuk menyimpan tipe edit saat ini (apakah 'mingguan' atau 'harian')
let tipeEditSaatIni = '';

function openModal(tipe) {
    tipeEditSaatIni = tipe;
    
    // Mengubah judul dan teks label di modal sesuai tombol yang dipencet
    if (tipe === 'mingguan') {
        document.getElementById("modalTitle").innerText = "Edit Target Mingguan";
        document.getElementById("modalLabel").innerText = "Masukkan Target Mingguan";
    } else if (tipe === 'harian') {
        document.getElementById("modalTitle").innerText = "Edit Target Harian";
        document.getElementById("modalLabel").innerText = "Masukkan Target Harian";
    }
    
    document.getElementById("modalTarget").style.display = "flex";
}

function closeModal() {
    document.getElementById("modalTarget").style.display = "none";
    document.getElementById("inputTarget").value = ""; 
}

function simpanTarget() {
    let nilaiBaru = document.getElementById("inputTarget").value;
    
    if(nilaiBaru.trim() !== "") {
        // Mengecek nilai baru ini harus dimasukkan ke Mingguan atau Harian
        if (tipeEditSaatIni === 'mingguan') {
            document.getElementById("teksTargetMingguan").innerHTML = `32.638K / <strong>${nilaiBaru}</strong>`;
        } else if (tipeEditSaatIni === 'harian') {
            document.getElementById("teksTargetHarian").innerHTML = `2.090K / <strong>${nilaiBaru}</strong>`;
        }
        
        closeModal();
    } else {
        alert("Silakan masukkan target terlebih dahulu!");
    }
}