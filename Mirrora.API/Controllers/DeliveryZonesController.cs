using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Mirrora.API.Data;
using Mirrora.API.Models;

namespace Mirrora.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class DeliveryZonesController : ControllerBase
    {
        private readonly MirroraDbContext _context;

        public DeliveryZonesController(MirroraDbContext context)
        {
            _context = context;
        }

        // GET: api/DeliveryZones
        [HttpGet]
        public async Task<ActionResult<IEnumerable<DeliveryZone>>> GetDeliveryZones()
        {
            return await _context.DeliveryZones
                .OrderBy(x => x.Id)
                .ToListAsync();
        }

        // GET: api/DeliveryZones/1
        [HttpGet("{id}")]
        public async Task<ActionResult<DeliveryZone>> GetDeliveryZone(int id)
        {
            var zone = await _context.DeliveryZones.FindAsync(id);

            if (zone == null)
                return NotFound();

            return zone;
        }

        // PUT: api/DeliveryZones/1
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateDeliveryZone(
            int id,
            DeliveryZone updatedZone)
        {
            var zone = await _context.DeliveryZones.FindAsync(id);

            if (zone == null)
                return NotFound();

            zone.Name = updatedZone.Name;
            zone.DeliveryCost = updatedZone.DeliveryCost;
            zone.IsActive = updatedZone.IsActive;

            await _context.SaveChangesAsync();

            return Ok(zone);
        }
    }
}
