import React, { useState } from "react";

export default function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Put your OpenWeather API Key here
  const API_KEY = "f1f91ae3b2dfbd2f33e7a799ebd73baf";

  // Real Weather API Call
  const getWeather = async () => {
    if (!city) {
      setError("Please enter city name");
      setWeather(null);
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      if (!response.ok) {
        throw new Error("City not found");
      }

      const data = await response.json();
      setWeather(data);
    } catch (err) {
      setError(err.message || "Something went wrong");
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  const getConditionEmoji = (condition) => {
    switch (condition) {
      case "Clear":
        return "☀️";
      case "Clouds":
        return "☁️";
      case "Rain":
        return "🌧️";
      case "Thunderstorm":
        return "⛈️";
      case "Snow":
        return "❄️";
      default:
        return "🌤️";
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
        fontFamily: "Segoe UI, sans-serif",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "420px",
          background: "rgba(255,255,255,0.95)",
          borderRadius: "20px",
          padding: "30px",
          boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
          backdropFilter: "blur(10px)",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "20px" }}>
          <h1 style={{ margin: 0 }}>🌤 Weather App</h1>
          <p style={{ color: "#555", fontSize: "14px" }}>
            Live Weather using OpenWeather API
          </p>
        </div>

        <div style={{ display: "flex", gap: "10px", marginBottom: "15px" }}>
          <input
            type="text"
            placeholder="Enter city name"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            style={{
              flex: 1,
              padding: "12px",
              borderRadius: "10px",
              border: "1px solid #ddd",
              outline: "none",
              fontSize: "14px",
            }}
          />

          <button
            onClick={getWeather}
            style={{
              padding: "12px 18px",
              borderRadius: "10px",
              border: "none",
              background: "#4facfe",
              color: "white",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            {loading ? "Loading..." : "Search"}
          </button>
        </div>

        {error && (
          <p style={{ color: "red", textAlign: "center" }}>{error}</p>
        )}

        {weather && (
          <div
            style={{
              marginTop: "20px",
              padding: "20px",
              borderRadius: "16px",
              background: "linear-gradient(135deg,#dfe9f3 0%, #ffffff 100%)",
              textAlign: "center",
              boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
            }}
          >
            <h2 style={{ marginBottom: "10px" }}>{weather.name}</h2>

            <div style={{ fontSize: "50px" }}>
              {getConditionEmoji(weather.weather[0].main)}
            </div>

            <h3 style={{ margin: "10px 0" }}>
              {Math.round(weather.main.temp)} °C
            </h3>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "12px",
                marginTop: "15px",
              }}
            >
              <div
                style={{
                  background: "white",
                  padding: "12px",
                  borderRadius: "12px",
                  boxShadow: "0 5px 15px rgba(0,0,0,0.08)",
                }}
              >
                💧 Humidity
                <div style={{ fontWeight: "bold" }}>
                  {weather.main.humidity}%
                </div>
              </div>

              <div
                style={{
                  background: "white",
                  padding: "12px",
                  borderRadius: "12px",
                  boxShadow: "0 5px 15px rgba(0,0,0,0.08)",
                }}
              >
                🌬 Wind
                <div style={{ fontWeight: "bold" }}>
                  {weather.wind.speed} m/s
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
