using System.Threading.Tasks;

namespace StudentApi.Services
{
    public interface IWeatherService
    {
        Task<WeatherResult?> GetWeatherByAddressAsync(string address);
    }

    public class WeatherResult
    {
        public double TemperatureC { get; set; }
        public string Description { get; set; } = string.Empty;
        public string City { get; set; } = string.Empty;
    }
}
