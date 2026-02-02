from django.db import models

class WindData(models.Model):
    state = models.CharField(max_length=100)
    district = models.CharField(max_length=100)
    basic_wind_speed = models.FloatField()

    def __str__(self):
        return f"{self.district}, {self.state} - {self.basic_wind_speed} m/s"

class SeismicData(models.Model):
    state = models.CharField(max_length=100)
    district = models.CharField(max_length=100)
    zone = models.CharField(max_length=10)
    zone_factor = models.FloatField()

    def __str__(self):
        return f"{self.district}, {self.state} - Zone {self.zone}"

class TemperatureData(models.Model):
    state = models.CharField(max_length=100)
    city = models.CharField(max_length=100)
    max_temp = models.FloatField()
    min_temp = models.FloatField()

    def __str__(self):
        return f"{self.city}, {self.state} - {self.min_temp}/{self.max_temp} C"
