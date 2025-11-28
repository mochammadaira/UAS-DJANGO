# backend/rental/views.py
from rest_framework import viewsets
from .models import Mobil, Pelanggan, Pemesanan
from .serializers import MobilSerializer, PelangganSerializer, PemesananSerializer

class MobilViewSet(viewsets.ModelViewSet):
    queryset = Mobil.objects.all()
    serializer_class = MobilSerializer

class PelangganViewSet(viewsets.ModelViewSet):
    queryset = Pelanggan.objects.all()
    serializer_class = PelangganSerializer

class PemesananViewSet(viewsets.ModelViewSet):
    queryset = Pemesanan.objects.all()
    serializer_class = PemesananSerializer