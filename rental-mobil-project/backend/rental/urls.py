# backend/rental/urls.py
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import MobilViewSet, PelangganViewSet, PemesananViewSet

router = DefaultRouter()
router.register(r'mobil', MobilViewSet)
router.register(r'pelanggan', PelangganViewSet)
router.register(r'pemesanan', PemesananViewSet)

urlpatterns = [
    path('api/', include(router.urls)),
]