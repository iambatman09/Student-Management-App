using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using StudentApi.Data;
using StudentApi.Models;
using StudentApi.Services;

namespace StudentApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class StudentsController : ControllerBase
    {
        private readonly StudentDbContext _context;
        private readonly IWeatherService _weather;

        public StudentsController(StudentDbContext context, IWeatherService weather)
        {
            _context = context;
            _weather = weather;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<Student>>> Get() =>
            await _context.Students.ToListAsync();

        [HttpGet("{id}")]
        public async Task<ActionResult<Student>> Get(int id)
        {
            var s = await _context.Students.FindAsync(id);
            return s == null ? NotFound() : Ok(s);
        }

        [HttpPost]
        public async Task<ActionResult<Student>> Post(Student student)
        {
            _context.Students.Add(student);
            await _context.SaveChangesAsync();
            return CreatedAtAction(nameof(Get), new { id = student.Id }, student);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Put(int id, Student student)
        {
            if (id != student.Id) return BadRequest();
            _context.Entry(student).State = EntityState.Modified;
            await _context.SaveChangesAsync();
            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var s = await _context.Students.FindAsync(id);
            if (s == null) return NotFound();
            _context.Students.Remove(s);
            await _context.SaveChangesAsync();
            return NoContent();
        }

        [HttpGet("{id}/weather")]
        public async Task<IActionResult> GetWeather(int id)
        {
            var student = await _context.Students.FindAsync(id);
            if (student == null) return NotFound();

            var weather = await _weather.GetWeatherByAddressAsync(student.Address);
            if (weather == null) return NotFound("Weather information not available");
            return Ok(new { student = student.Name, address = student.Address, weather });
        }
    }
}
