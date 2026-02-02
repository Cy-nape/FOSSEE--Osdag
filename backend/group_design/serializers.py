from rest_framework import serializers
from .models import WindData, SeismicData, TemperatureData

class WindDataSerializer(serializers.ModelSerializer):
    class Meta:
        model = WindData
        fields = '__all__'

class SeismicDataSerializer(serializers.ModelSerializer):
    class Meta:
        model = SeismicData
        fields = '__all__'

class TemperatureDataSerializer(serializers.ModelSerializer):
    class Meta:
        model = TemperatureData
        fields = '__all__'
