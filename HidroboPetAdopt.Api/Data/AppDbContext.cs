using HidroboPetAdopt.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace HidroboPetAdopt.Api.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }

        public DbSet<Adopcion> Adopciones { get; set; }
    }
}