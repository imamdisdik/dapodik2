const sheetUrl = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTj4fNnUndL6SAiuEqUldcSe3t-rIqtWtt5vBvcPkzMYRDOAjxiLG04SyP4JKIm0HurMGpHWivo0hfj/pub?gid=1555440813&single=true&output=csvhttps://docs.google.com/spreadsheets/d/e/2PACX-1vTj4fNnUndL6SAiuEqUldcSe3t-rIqtWtt5vBvcPkzMYRDOAjxiLG04SyP4JKIm0HurMGpHWivo0hfj/pub?gid=1555440813&single=true&output=csv';
const referensiUrl = 'referensi_sekolah.json';

async function fetchCSV(url) {
    const response = await fetch(url);
    const data = await response.text();
    return Papa.parse(data, { header: true }).data;
}

async function fetchJSON(url) {
    const response = await fetch(url);
    return await response.json();
}

function isMatch(sekolah, kabupaten, referensi) {
    return referensi.some(ref =>
        ref.nama_sekolah.toLowerCase().trim() === sekolah.toLowerCase().trim() &&
        ref.kabupaten.toLowerCase().trim() === kabupaten.toLowerCase().trim()
    );
}

async function main() {
    const formData = await fetchCSV(sheetUrl);
    const referensiData = await fetchJSON(referensiUrl);

    const tbody = document.getElementById('data-body');
    tbody.innerHTML = '';

    formData.forEach(row => {
        const nama = row["Nama"] || "-";
        const sekolah = row["Satuan Perangkat Kerja Daerah/SKPD/Unit Kerja"] || "-";
        const kabupaten = row["Kabupaten/Kota"] || "-";

        const valid = isMatch(sekolah, kabupaten, referensiData);
        const status = valid ? "✅ Cocok" : "❌ Tidak Cocok";

        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td class="border px-4 py-2">${nama}</td>
            <td class="border px-4 py-2">${sekolah}</td>
            <td class="border px-4 py-2">${kabupaten}</td>
            <td class="border px-4 py-2 font-bold ${valid ? 'text-green-600' : 'text-red-600'}">${status}</td>
        `;
        tbody.appendChild(tr);
    });
}

main();
