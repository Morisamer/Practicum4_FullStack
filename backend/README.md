# Backend

Flask API для каталога книг. Данные загружаются из SQLite. При отсутствии базы данных она создается автоматически из CSV-файлов в папке `data`.

```powershell
python -m venv venv
.\venv\Scripts\activate
pip install -r requirements.txt
python app.py
```
