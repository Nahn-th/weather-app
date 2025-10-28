from flask import Flask, request, jsonify
import requests
import os
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)

API_KEY = os.getenv("OPENWEATHER_API_KEY")

@app.route("/api/weather")
def get_weather():
    city = request.args.get("city")
    country = request.args.get("country", "")
    if not city:
        return jsonify({"error": "Missing city"}), 400

    url = f"http://api.openweathermap.org/data/2.5/weather?q={city},{country}&appid={API_KEY}&units=metric"
    r = requests.get(url)
    return jsonify(r.json())

@app.route("/api/suggest/cities")
def suggest_cities():
    q = request.args.get("q", "").lower()
    cities = ["Hanoi", "Ho Chi Minh City", "Da Nang", "London", "Paris", "Tokyo", "New York"]
    suggestions = [c for c in cities if q in c.lower()]
    return jsonify(suggestions[:5])

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
