using AngularTry.Data;
using AngularTry.Models.Domains;
using AngularTry.Models.DTO;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace AngularTry.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ContactController : ControllerBase
    {
        private readonly ApplicationDbContext _dbContext;
        public ContactController(ApplicationDbContext dbContext)
        {
            _dbContext = dbContext;
        }
        [HttpGet]
        public IActionResult GetContacts()
        {
            var contacts = _dbContext.ContactUsers.ToList();
            return Ok(contacts);
        }
        [HttpPost]
        public IActionResult AddContact([FromBody] ContactUserRequestDTO request)
        {
            var existingPhoneNumber = _dbContext.ContactUsers.FirstOrDefault(n => n.PhoneNumber == request.PhoneNumber);
            var existingEmail = _dbContext.ContactUsers.FirstOrDefault(n => n.Email == request.Email);
            if(existingEmail != null)
            {
                return BadRequest("Email is exist");
            }
            if (existingPhoneNumber!=null)
            {
                return BadRequest("Phone Number Exist");
            }
            if(request.Name ==null)
            {
                return BadRequest("Name Required");
            }
            
            var contacts = new ContactUser
            {
                Name = request.Name,
                Email = request.Email,
                PhoneNumber = request.PhoneNumber,
                Favorite = true
            };
            _dbContext.ContactUsers.Add(contacts);
            _dbContext.SaveChanges();
            return Ok();
        }
        [HttpDelete("{id}")]
        public IActionResult DeleteContact(int id)
        {
            var res = _dbContext.ContactUsers.Find(id);
            if(res == null)
            {
                return BadRequest("Not Found");
            }
            _dbContext.ContactUsers.Remove(res);
            _dbContext.SaveChanges();
            return Ok();
        }
        [HttpPut("{id}")]
        public IActionResult UpdateContact(int id, [FromBody] ContactUserRequestDTO dto)
        {
            var result = _dbContext.ContactUsers.FirstOrDefault(n => n.Id == id);
            if(result == null)
            {
                return NotFound("user not found");
            }
            result.Name = dto.Name;
            result.Email = dto.Email;
            result.PhoneNumber = dto.PhoneNumber;
            result.Favorite = true;
            
            _dbContext.SaveChanges();
            return Ok(result);
        }
    }
}
