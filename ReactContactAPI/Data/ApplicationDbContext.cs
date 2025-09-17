using AngularTry.Models.Domains;
using Microsoft.EntityFrameworkCore;

namespace AngularTry.Data
{
    public class ApplicationDbContext : DbContext
    {

        public ApplicationDbContext(DbContextOptions options):base(options) 
        {
            
        }
        public DbSet<ContactUser> ContactUsers { get; set; }
    }
}
