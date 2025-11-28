// frontend/app.js
// frontend/app.js — versi diperbaiki untuk tampilan tabel lebih lega & rapi

const API_URL = 'http://127.0.0.1:8000/api/';

async function loadData() {
    try {
        // Mobil
        const mobilRes = await fetch(API_URL + 'mobil/');
        const mobils = await mobilRes.json();
        const mobilList = document.getElementById('mobilList');
        mobilList.innerHTML = `
      <div class="overflow-x-auto">
        <table class="min-w-full bg-white border border-gray-200 rounded-xl overflow-hidden">
          <thead class="bg-gradient-to-r from-primary to-secondary text-white">
            <tr>
              <th class="py-3 px-4 text-left font-bold">ID</th>
              <th class="py-3 px-4 text-left font-bold">Merk</th>
              <th class="py-3 px-4 text-left font-bold">Model</th>
              <th class="py-3 px-4 text-left font-bold">Plat</th>
              <th class="py-3 px-4 text-left font-bold">Status</th>
              <th class="py-3 px-4 text-left font-bold">Aksi</th>
            </tr>
          </thead>
          <tbody>
            ${mobils.map(m => `
              <tr class="border-b border-gray-100 hover:bg-blue-50 transition-colors">
                <td class="py-3 px-4">${m.id}</td>
                <td class="py-3 px-4">${m.merk}</td>
                <td class="py-3 px-4">${m.model}</td>
                <td class="py-3 px-4">${m.nomor_plat}</td>
                <td class="py-3 px-4">${m.status}</td>
                <td class="py-3 px-4">
                  <button onclick="deleteMobil(${m.id})"
                    class="px-3 py-1 bg-red-500 text-white rounded-md hover:bg-red-600 transition">
                    Hapus
                  </button>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;

        // Isi dropdown mobil
        const mobilSelect = document.getElementById('mobilSelect');
        mobilSelect.innerHTML = mobils.map(m =>
            `<option value="${m.id}">${m.merk} ${m.model} (${m.nomor_plat})</option>`
        ).join('');

        // Pelanggan
        const pelangganRes = await fetch(API_URL + 'pelanggan/');
        const pelanggans = await pelangganRes.json();
        const pelangganList = document.getElementById('pelangganList');
        pelangganList.innerHTML = `
      <div class="overflow-x-auto">
        <table class="min-w-full bg-white border border-gray-200 rounded-xl overflow-hidden">
          <thead class="bg-gradient-to-r from-secondary to-teal-500 text-white">
            <tr>
              <th class="py-3 px-4 text-left font-bold">ID</th>
              <th class="py-3 px-4 text-left font-bold">Nama</th>
              <th class="py-3 px-4 text-left font-bold">Telepon</th>
              <th class="py-3 px-4 text-left font-bold">Alamat</th>
              <th class="py-3 px-4 text-left font-bold">Aksi</th>
            </tr>
          </thead>
          <tbody>
            ${pelanggans.map(p => `
              <tr class="border-b border-gray-100 hover:bg-green-50 transition-colors">
                <td class="py-3 px-4">${p.id}</td>
                <td class="py-3 px-4">${p.nama}</td>
                <td class="py-3 px-4">${p.no_telepon}</td>
                <td class="py-3 px-4">${p.alamat}</td>
                <td class="py-3 px-4">
                  <button onclick="deletePelanggan(${p.id})"
                    class="px-3 py-1 bg-red-500 text-white rounded-md hover:bg-red-600 transition">
                    Hapus
                  </button>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;

        // Isi dropdown pelanggan
        const pelangganSelect = document.getElementById('pelangganSelect');
        pelangganSelect.innerHTML = pelanggans.map(p =>
            `<option value="${p.id}">${p.nama} - ${p.no_telepon}</option>`
        ).join('');

        // Pemesanan
        const pemesananRes = await fetch(API_URL + 'pemesanan/');
        const pemesanans = await pemesananRes.json();
        const pemesananList = document.getElementById('pemesananList');
        pemesananList.innerHTML = `
      <div class="overflow-x-auto">
        <table class="min-w-full bg-white border border-gray-200 rounded-xl overflow-hidden">
          <thead class="bg-gradient-to-r from-info to-blue-600 text-white">
            <tr>
              <th class="py-3 px-4 text-left font-bold">ID</th>
              <th class="py-3 px-4 text-left font-bold">Mobil</th>
              <th class="py-3 px-4 text-left font-bold">Pelanggan</th>
              <th class="py-3 px-4 text-left font-bold">Mulai</th>
              <th class="py-3 px-4 text-left font-bold">Selesai</th>
              <th class="py-3 px-4 text-left font-bold">Harga</th>
              <th class="py-3 px-4 text-left font-bold">Status</th>
              <th class="py-3 px-4 text-left font-bold">Aksi</th>
            </tr>
          </thead>
          <tbody>
            ${pemesanans.map(p => `
              <tr class="border-b border-gray-100 hover:bg-indigo-50 transition-colors">
                <td class="py-3 px-4">${p.id}</td>
                <td class="py-3 px-4">${p.mobil.merk} ${p.mobil.model}</td>
                <td class="py-3 px-4">${p.pelanggan.nama}</td>
                <td class="py-3 px-4">${p.tanggal_mulai}</td>
                <td class="py-3 px-4">${p.tanggal_selesai}</td>
                <td class="py-3 px-4">Rp${parseFloat(p.total_harga).toLocaleString()}</td>
                <td class="py-3 px-4">${p.status}</td>
                <td class="py-3 px-4">
                  <button onclick="deletePemesanan(${p.id})"
                    class="px-3 py-1 bg-red-500 text-white rounded-md hover:bg-red-600 transition">
                    Hapus
                  </button>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;

    } catch (err) {
        console.error(err);
        alert('Gagal memuat data');
    }
}

// Fungsi hapus
window.deleteMobil = async (id) => {
    if (!confirm('Hapus mobil ini?')) return;
    await fetch(API_URL + `mobil/${id}/`, { method: 'DELETE' });
    loadData();
};

window.deletePelanggan = async (id) => {
    if (!confirm('Hapus pelanggan ini?')) return;
    await fetch(API_URL + `pelanggan/${id}/`, { method: 'DELETE' });
    loadData();
};

window.deletePemesanan = async (id) => {
    if (!confirm('Hapus pemesanan ini?')) return;
    await fetch(API_URL + `pemesanan/${id}/`, { method: 'DELETE' });
    loadData();
};

// Form submit
document.getElementById('mobilForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = {
        merk: document.getElementById('merk').value,
        model: document.getElementById('model').value,
        tahun: parseInt(document.getElementById('tahun').value),
        nomor_plat: document.getElementById('nomor_plat').value,
        status: "Tersedia"
    };
    await fetch(API_URL + 'mobil/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });
    loadData();
    e.target.reset();
});

document.getElementById('pelangganForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = {
        nama: document.getElementById('nama').value,
        no_telepon: document.getElementById('no_telepon').value,
        alamat: document.getElementById('alamat').value
    };
    await fetch(API_URL + 'pelanggan/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });
    loadData();
    e.target.reset();
});

document.getElementById('pemesananForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = {
        mobil_id: parseInt(document.getElementById('mobilSelect').value),
        pelanggan_id: parseInt(document.getElementById('pelangganSelect').value),
        tanggal_mulai: document.getElementById('tanggal_mulai').value,
        tanggal_selesai: document.getElementById('tanggal_selesai').value,
        total_harga: parseFloat(document.getElementById('total_harga').value),
        status: "Aktif"
    };
    await fetch(API_URL + 'pemesanan/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });
    loadData();
    e.target.reset();
});

// Jalankan saat halaman dimuat
loadData();