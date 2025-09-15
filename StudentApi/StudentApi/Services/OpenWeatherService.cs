using System.Net.Http;
using System.Net.Http.Json;
using Microsoft.Extensions.Configuration;
using System.Threading.Tasks;
using System.Linq;

namespace StudentApi.Services
{
    public class OpenWeatherService : IWeatherService
    {
        private readonly HttpClient _http;
        private readonly string _apiKey;

        public OpenWeatherService(HttpClient http, IConfiguration config)
        {
            _http = http;
            _apiKey = config["Weather:OpenWeatherApiKey"] ?? "";
        }

        public async Task<WeatherResult?> GetWeatherByAddressAsync(string address)
        {
            if (string.IsNullOrWhiteSpace(_apiKey)) return null;

            // 1) Geocode (OpenWeatherMap direct geocoding)
            var geoUrl = $"http://api.openweathermap.org/geo/1.0/direct?q={Uri.EscapeDataString(address)}&limit=1&appid={_apiKey}";
            var geores = await _http.GetFromJsonAsync<List<GeocodeItem>>(geoUrl);
            var geo = geores?.FirstOrDefault();
            if (geo == null) return null;

            // 2) Weather by lat/lon
            var weatherUrl = $"https://api.openweathermap.org/data/2.5/weather?lat={geo.lat}&lon={geo.lon}&appid={_apiKey}&units=metric";
            var w = await _http.GetFromJsonAsync<OpenWeatherResponse>(weatherUrl);
            if (w == null) return null;

            return new WeatherResult
            {
                City = geo.name,
                TemperatureC = w.main?.temp ?? 0,
                Description = w.weather?.FirstOrDefault()?.description ?? string.Empty
            };
        }

        private class GeocodeItem { public double lat { get; set; } public double lon { get; set; } public string name { get; set; } = ""; }
        private class OpenWeatherResponse { public OpenWeatherMain? main { get; set; } public List<OpenWeatherWeather>? weather { get; set; } }
        private class OpenWeatherMain { public double temp { get; set; } }
        private class OpenWeatherWeather { public string description { get; set; } = ""; }
    }
}
