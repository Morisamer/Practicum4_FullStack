cd backend
if (!(Test-Path venv)) {
  python -m venv venv
}
.\venv\Scripts\activate
pip install -r requirements.txt
python app.py
