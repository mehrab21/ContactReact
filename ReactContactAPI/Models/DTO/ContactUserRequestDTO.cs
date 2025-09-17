namespace AngularTry.Models.DTO
{
    public class ContactUserRequestDTO
    {
        public required string Name { get; set; }
        public required string Email { get; set; }
        public required string PhoneNumber { get; set; }
        public bool Favorite { get; set; }
    }
}
