# backend/rental/models.py
from django.db import models

class Mobil(models.Model):
    merk = models.CharField(max_length=100)
    model = models.CharField(max_length=100)
    tahun = models.IntegerField()
    nomor_plat = models.CharField(max_length=20, unique=True)
    status = models.CharField(max_length=20, default="Tersedia")  # Tersedia/Disewa

    def __str__(self):
        return f"{self.merk} {self.model} ({self.nomor_plat})"

class Pelanggan(models.Model):
    nama = models.CharField(max_length=100)
    no_telepon = models.CharField(max_length=15)
    alamat = models.TextField()

    def __str__(self):
        return self.nama

class Pemesanan(models.Model):
    mobil = models.ForeignKey(Mobil, on_delete=models.CASCADE)
    pelanggan = models.ForeignKey(Pelanggan, on_delete=models.CASCADE)
    tanggal_mulai = models.DateField()
    tanggal_selesai = models.DateField()
    total_harga = models.DecimalField(max_digits=10, decimal_places=2)
    status = models.CharField(max_length=20, default="Aktif")  # Aktif/Selesai/Dibatalkan

    def __str__(self):
        return f"Pesan {self.mobil} oleh {self.pelanggan}"