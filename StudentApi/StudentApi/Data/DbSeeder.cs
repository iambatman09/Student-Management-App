using StudentApi.Models;

namespace StudentApi.Data
{
    public static class DbSeeder
    {
        public static void Seed(StudentDbContext context)
        {
            if (context.Students.Any()) return;

            context.Students.AddRange(
                new Student 
                { 
                    Name = "Alice", 
                    English = 85, 
                    Tamil = 78, 
                    Maths = 92, 
                    Science = 88, 
                    Social = 80, 
                    TotalMarks = 85 + 78 + 92 + 88 + 80, 
                    Address = "Chennai,IN" 
                },
                new Student 
                { 
                    Name = "Bob", 
                    English = 70, 
                    Tamil = 75, 
                    Maths = 82, 
                    Science = 79, 
                    Social = 85, 
                    TotalMarks = 70 + 75 + 82 + 79 + 85, 
                    Address = "Bengaluru,IN" 
                },
                new Student 
                { 
                    Name = "Surya", 
                    English = 95, 
                    Tamil = 90, 
                    Maths = 98, 
                    Science = 92, 
                    Social = 94, 
                    TotalMarks = 95 + 90 + 98 + 92 + 94, 
                    Address = "Mumbai,IN" 
                }
            );

            context.SaveChanges();
        }
    }
}
