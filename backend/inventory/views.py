from rest_framework import viewsets
from .models import Product
from .serializers import ProductSerializer
from users.permissions import IsManager, IsSales

class ProductViewSet(viewsets.ModelViewSet):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer

    def get_permissions(self):
        if self.action in ['list', 'retrieve']:
            return [IsSales()]
        elif self.action in ['create', 'update', 'partial_update', 'destroy']:
            return [IsManager()]
        return super().get_permissions()