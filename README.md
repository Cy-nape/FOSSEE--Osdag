# OSDAG Group Design Project

## Project Structure
This project is divided into two main parts:
- **backend**: A Django REST Framework API handling data and validation.
- **frontend**: A React (Vite) application for the user interface.

## Prerequisites
- Python 3.8+
- Node.js & npm (for frontend)

## Setup & Running

### Backend
1. Navigate to `backend` directory:
   ```bash
   cd backend
   ```
2. Create virtual environment and install dependencies:
   ```bash
   python3 -m venv venv
   source venv/bin/activate
   pip install -r requirements.txt
   ```
   *(Note: requirements.txt is not explicitly created but `django djangorestframework django-cors-headers` are required)*

3. Run Migrations and Load Data:
   ```bash
   python manage.py makemigrations
   python manage.py migrate
   python manage.py load_data
   ```

4. Start Server:
   ```bash
   python manage.py runserver
   ```
   Server runs at `http://127.0.0.1:8000`.

### Frontend
1. Navigate to `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start Dev Server:
   ```bash
   npm run dev
   ```
   App runs at `http://localhost:3000` (or similar).

## Features implemented
- **Dual Location Mode**: Select from database (Assam, Delhi, etc.) or enter manual wind/seismic/temp parameters.
- **Geometry Validation**: Inputs strictly validated (Span 20-45m, Width 4.25-24m).
- **Auto-Update Logic**: "Modify Additional Geometry" popup calculates number of girders based on width, overhang, and spacing.
- **Reference Image**: Bridge cross-section diagram pops up automatically when geometric details are entered.
