# backend/rental/serializers.py
from rest_framework import serializers
from .models import Mobil, Pelanggan, Pemesanan

class MobilSerializer(serializers.ModelSerializer):
    class Meta:
        model = Mobil
        fields = '__all__'

class PelangganSerializer(serializers.ModelSerializer):
    class Meta:
        model = Pelanggan
        fields = '__all__'

class PemesananSerializer(serializers.ModelSerializer):
    mobil = MobilSerializer(read_only=True)
    pelanggan = PelangganSerializer(read_only=True)
    mobil_id = serializers.PrimaryKeyRelatedField(
        queryset=Mobil.objects.all(), write_only=True, source='mobil'
    )
    pelanggan_id = serializers.PrimaryKeyRelatedField(
        queryset=Pelanggan.objects.all(), write_only=True, source='pelanggan'
    )

    class Meta:
        model = Pemesanan
        fields = '__all__'