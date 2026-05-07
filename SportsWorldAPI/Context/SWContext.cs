using Microsoft.EntityFrameworkCore;
using SportsWorldAPI.Models;

namespace SportsWorldAPI.Context;

public class SWContext(DbContextOptions options) : DbContext(options)
{
    public DbSet<Athlete> Atheletes { get; set; }
    public DbSet<Finance> Finances { get; set; }
    public DbSet<Venue> Venues { get; set; }
}