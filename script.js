// Mendapatkan elemen-elemen yang diperlukan
const angka1Input = document.getElementById('angka1');
const angka2Input = document.getElementById('angka2');
const operatorButtons = document.querySelectorAll('.operator-btn');
const hasilDisplay = document.getElementById('hasil');
const clearButton = document.getElementById('clear');

// Variabel untuk menyimpan operator yang dipilih
let selectedOperator = null;

// Fungsi untuk memvalidasi input angka
function validateInput(input) {
    // Hapus karakter non-angka kecuali tanda minus dan titik desimal
    let cleanedValue = input.value.replace(/[^\d.-]/g, '');
    
    // Validasi format angka
    if (cleanedValue !== '') {
        // Pastikan hanya ada satu tanda minus di awal
        if (cleanedValue.indexOf('-') > 0) {
            cleanedValue = cleanedValue.replace(/-/g, '');
        }
        
        // Pastikan hanya ada satu titik desimal
        const dotCount = (cleanedValue.match(/\./g) || []).length;
        if (dotCount > 1) {
            const parts = cleanedValue.split('.');
            cleanedValue = parts[0] + '.' + parts.slice(1).join('');
        }
        
        // Hindari input seperti "-" atau "." saja
        if (cleanedValue === '-' || cleanedValue === '.') {
            cleanedValue = '';
        }
    }
    
    input.value = cleanedValue;
    
    // Validasi tambahan untuk memberikan feedback real-time
    if (cleanedValue !== '' && isNaN(parseFloat(cleanedValue))) {
        return false; // Input tidak valid
    }
    return true; // Input valid
}

// Fungsi untuk menghitung hasil
function hitung() {
    // Validasi input sebelum perhitungan
    const isValid1 = validateInput(angka1Input);
    const isValid2 = validateInput(angka2Input);
    
    const angka1Str = angka1Input.value.trim();
    const angka2Str = angka2Input.value.trim();
    
    // Reset class error
    hasilDisplay.classList.remove('error');
    
    // Cek apakah input kosong
    if (angka1Str === '' || angka2Str === '') {
        hasilDisplay.textContent = 'input tidak valid. Harap masukkan angka yang benar';
        hasilDisplay.classList.add('error');
        return;
    }
    
    // Cek apakah input valid
    if (!isValid1 || !isValid2 || isNaN(parseFloat(angka1Str)) || isNaN(parseFloat(angka2Str))) {
        hasilDisplay.textContent = 'input tidak valid. Harap masukkan angka yang benar';
        hasilDisplay.classList.add('error');
        return;
    }
    
    const angka1 = parseFloat(angka1Str);
    const angka2 = parseFloat(angka2Str);
    let hasil = 0;

    if (selectedOperator) {
        switch (selectedOperator) {
            case '+':
                hasil = angka1 + angka2;
                break;
            case '-':
                hasil = angka1 - angka2;
                break;
            case '*':
                hasil = angka1 * angka2;
                break;
            case '/':
                if (angka2 !== 0) {
                    hasil = angka1 / angka2;
                } else {
                    hasilDisplay.textContent = 'Error: Pembagian dengan nol';
                    hasilDisplay.classList.add('error');
                    return;
                }
                break;
        }
    } else {
        hasilDisplay.textContent = 'Pilih operator terlebih dahulu';
        hasilDisplay.classList.add('error');
        return;
    }

    // Menampilkan hasil dengan format yang bagus
    hasilDisplay.textContent = Number(hasil.toFixed(2)).toLocaleString('id-ID');
}

// Event listener untuk operator buttons
operatorButtons.forEach(button => {
    button.addEventListener('click', function() {
        // Menghapus class active dari semua button
        operatorButtons.forEach(btn => btn.classList.remove('active'));
        
        // Menambahkan class active ke button yang diklik
        this.classList.add('active');
        
        // Menyimpan operator yang dipilih
        selectedOperator = this.dataset.operator;
        
        // Validasi input
        validateInput(angka1Input);
        validateInput(angka2Input);
        
        // Cek apakah input kosong atau tidak valid
        if (angka1Input.value.trim() === '' || angka2Input.value.trim() === '') {
            hasilDisplay.textContent = 'input tidak valid. Harap masukkan angka yang benar';
            hasilDisplay.classList.add('error');
            return;
        }
        
        // Cek apakah input valid
        if (isNaN(parseFloat(angka1Input.value)) || isNaN(parseFloat(angka2Input.value))) {
            hasilDisplay.textContent = 'input tidak valid. Harap masukkan angka yang benar';
            hasilDisplay.classList.add('error');
            return;
        }
        
        // Jika semua valid, hitung hasil
        hitung();
    });
});

// Event listener untuk input angka dengan validasi real-time
angka1Input.addEventListener('input', function() {
    validateInput(this);
    if (selectedOperator && angka2Input.value.trim() !== '') {
        hitung();
    }
});

angka2Input.addEventListener('input', function() {
    validateInput(this);
    if (selectedOperator && angka1Input.value.trim() !== '') {
        hitung();
    }
});

// Event listener untuk tombol clear
clearButton.addEventListener('click', function() {
    angka1Input.value = '';
    angka2Input.value = '';
    hasilDisplay.textContent = '0';
    hasilDisplay.classList.remove('error'); // Hapus class error saat clear
    selectedOperator = null;
    operatorButtons.forEach(btn => btn.classList.remove('active'));
    angka1Input.focus();
});

// Event listener untuk keyboard support dengan validasi
document.addEventListener('keydown', function(event) {
    // Fokus ke input pertama saat halaman dimuat
    if (!angka1Input.value && !angka2Input.value) {
        angka1Input.focus();
    }
    
    // Keyboard shortcut untuk operator
    switch(event.key) {
        case '+':
            document.querySelector('[data-operator="+"]').click();
            break;
        case '-':
            document.querySelector('[data-operator="-"]').click();
            break;
        case '*':
            document.querySelector('[data-operator="*"]').click();
            break;
        case '/':
            document.querySelector('[data-operator="/"]').click();
            break;
        case 'Enter':
            if (selectedOperator && angka1Input.value.trim() !== '' && angka2Input.value.trim() !== '') {
                hitung();
            }
            break;
        case 'Escape':
            clearButton.click();
            break;
    }
});

// Fokus ke input pertama saat halaman dimuat
window.addEventListener('load', function() {
    angka1Input.focus();
});