from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.db.models import Q
from .models import WindData, SeismicData, TemperatureData
from .serializers import WindDataSerializer, SeismicDataSerializer, TemperatureDataSerializer
import json
import os
from django.conf import settings

class LocationListView(APIView):
    def get(self, request):
        # Load from referenceData.json
        file_path = os.path.join(settings.BASE_DIR, 'group_design', 'data', 'referenceData.json')
        try:
            with open(file_path, 'r') as f:
                data = json.load(f)
            
            # Extract States and Districts
            # Strategy:
            # - Wind table has "City/Town" (use as district)
            # - Temp table has "State" and "Station" (use Station as district)
            # - Seismic table has "Town"
            
            # We want a unified list. Let's iterate through Temperature table first as it has STATE mapped.
            loc_map = {} # state -> set(districts)
            
            tables = data.get('tables', [])
            
            # 1. Temperature Table (Index 1 usually, check title)
            temp_table = next((t for t in tables if "Temperature" in t['title']), None)
            if temp_table:
                # Headers: State, Station, Max, Min
                for row in temp_table['rows']:
                    state = row[0].strip()
                    district = row[1].strip()
                    if state not in loc_map:
                        loc_map[state] = set()
                    loc_map[state].add(district)
            
            # Convert to list format
            response_data = []
            for state, districts in sorted(loc_map.items()):
                response_data.append({
                    "state": state,
                    "districts": sorted(list(districts))
                })
                
            return Response(response_data)
        except Exception as e:
            return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

class LocationDataView(APIView):
    def get(self, request):
        state = request.query_params.get('state')
        district = request.query_params.get('district')
        
        if not district:
            return Response({"error": "District is required"}, status=status.HTTP_400_BAD_REQUEST)
            
        file_path = os.path.join(settings.BASE_DIR, 'group_design', 'data', 'referenceData.json')
        with open(file_path, 'r') as f:
            data = json.load(f)
        
        response = {
            "wind": None,
            "seismic": None,
            "temperature": None
        }
        
        tables = data.get('tables', [])
        
        # Helper to clean strings
        def norm(s): return str(s).lower().strip()
        target = norm(district)
        
        # 1. Wind Data
        # Headers: City/Town, Speed
        wind_table = next((t for t in tables if "Wind" in t['title']), None)
        if wind_table:
            for row in wind_table['rows']:
                city = norm(row[0])
                # Relaxed matching: verify if city is contained in target or vice versa
                if city == target or city in target or target in city:
                    response['wind'] = {"basic_wind_speed": row[1]}
                    break
        
        # 2. Temperature Data
        # Headers: State, Station, Max, Min
        temp_table = next((t for t in tables if "Temperature" in t['title']), None)
        if temp_table:
            for row in temp_table['rows']:
                # row[1] is Station
                station = norm(row[1])
                if station == target or station in target or target in station:
                    response['temperature'] = {
                        "max_temp": row[2],
                        "min_temp": row[3]
                    }
                    break

        # 3. Seismic Data
        # Headers: Town, Zone, Z
        seismic_table = next((t for t in tables if "Seismic" in t['title']), None)
        if seismic_table:
            for row in seismic_table['rows']:
                # row[0] is Town
                town = norm(row[0])
                if town == target or town in target or target in town:
                    response['seismic'] = {
                        "zone": row[1],
                        "zone_factor": row[2]
                    }
                    break
        
        return Response(response)

class ValidateGeometryView(APIView):
    def post(self, request):
        data = request.data
        # Example validation
        span = data.get('span')
        if span:
             try:
                 span_val = float(span)
                 if not (20 <= span_val <= 45):
                      return Response({"error": "Span must be between 20m and 45m"}, status=status.HTTP_400_BAD_REQUEST)
             except ValueError:
                  return Response({"error": "Invalid span value"}, status=status.HTTP_400_BAD_REQUEST)
        
        return Response({"status": "valid"})
