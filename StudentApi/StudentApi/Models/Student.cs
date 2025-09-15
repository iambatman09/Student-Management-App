using System.ComponentModel.DataAnnotations;

namespace StudentApi.Models
{
    public class Student
    {
        public int Id { get; set; }
        [Required]
        public required string Name { get; set; }
        public int English { get; set; }
        public int Tamil { get; set; }
        public int Maths { get; set; }
        public int Science { get; set; }
        public int Social { get; set; }
        public int TotalMarks { get; set; } 
        public required string Address { get; set; }
    }
}
