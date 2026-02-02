import csv
import json
import os
from django.core.management.base import BaseCommand
from django.conf import settings
from group_design.models import WindData, SeismicData, TemperatureData

class Command(BaseCommand):
    help = 'Load initial data from CSV files'

    def handle(self, *args, **kwargs):
        data_dir = os.path.join(settings.BASE_DIR, 'group_design', 'data')
        
        # Load Wind Data
        with open(os.path.join(data_dir, 'wind.csv'), 'r') as f:
            reader = csv.DictReader(f)
            for row in reader:
                WindData.objects.get_or_create(
                    state=row['State'],
                    district=row['District'],
                    defaults={'basic_wind_speed': float(row['BasicWindSpeed'])}
                )
        self.stdout.write("Wind Data Loaded")

        # Load Seismic Data
        with open(os.path.join(data_dir, 'seismic.csv'), 'r') as f:
            reader = csv.DictReader(f)
            for row in reader:
                SeismicData.objects.get_or_create(
                    state=row['State'],
                    district=row['District'],
                    defaults={
                        'zone': row['Zone'],
                        'zone_factor': float(row['ZoneFactor'])
                    }
                )
        self.stdout.write("Seismic Data Loaded")

        # Load Temperature Data
        with open(os.path.join(data_dir, 'temperature.csv'), 'r') as f:
            reader = csv.DictReader(f)
            for row in reader:
                TemperatureData.objects.get_or_create(
                    state=row['State'],
                    city=row['City'],
                    defaults={
                        'max_temp': float(row['MaxTemp']),
                        'min_temp': float(row['MinTemp'])
                    }
                )
        self.stdout.write("Temperature Data Loaded")
