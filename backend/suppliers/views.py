from rest_framework import viewsets
from .models import Supplier
from .serializers import SupplierSerializer
from users.permissions import IsManager, IsSales

class SupplierViewSet(viewsets.ModelViewSet):
    queryset = Supplier.objects.all()
    serializer_class = SupplierSerializer

    def get_permissions(self):
        if self.action in ['list', 'retrieve']:
            return [IsSales()]
        else:
            return [IsManager()]