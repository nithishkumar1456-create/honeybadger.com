from django.contrib import admin
from django.urls import path, include
from rest_framework.routers import DefaultRouter

from inventory.views import ProductViewSet
from warehouse.views import WarehouseViewSet
from suppliers.views import SupplierViewSet

from rest_framework_simplejwt.views import TokenObtainPairView
from chatbot.views import chat

router = DefaultRouter()
router.register(r'products', ProductViewSet)
router.register(r'warehouses', WarehouseViewSet)
router.register(r'suppliers', SupplierViewSet)

urlpatterns = [
    path('admin/', admin.site.urls),

    path('api/chat/', chat),

    path('api/login/', TokenObtainPairView.as_view()),

    path('api/', include(router.urls)),
]