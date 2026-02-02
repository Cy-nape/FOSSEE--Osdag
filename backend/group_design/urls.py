from django.urls import path
from .views import LocationListView, LocationDataView, ValidateGeometryView

urlpatterns = [
    path('locations/', LocationListView.as_view(), name='location-list'),
    path('location-data/', LocationDataView.as_view(), name='location-data'),
    path('validate-geometry/', ValidateGeometryView.as_view(), name='validate-geometry'),
]
