using System.ComponentModel.DataAnnotations;

namespace AngularTry.Models.Domains
{
    public class ContactUser
    {
        [Key]
        public int Id { get; set; }
        public required string Name { get; set; }
        public required string Email { get; set; }
        public required string PhoneNumber { get; set; }
        public bool Favorite { get; set; }

    }
}
