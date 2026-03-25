from rest_framework import viewsets
from .models import Warehouse
from .serializers import WarehouseSerializer
from users.permissions import IsAdmin, IsSales

class WarehouseViewSet(viewsets.ModelViewSet):
    queryset = Warehouse.objects.all()
    serializer_class = WarehouseSerializer

    def get_permissions(self):
        if self.action in ['list', 'retrieve']:
            return [IsSales()]
        else:
            return [IsAdmin()]