using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Mirrora.API.Data;
using Mirrora.API.Services;

namespace Mirrora.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class PricingController : ControllerBase
    {
        private readonly PricingService _pricingService;
        private readonly MirroraDbContext _context;

        public PricingController(
            PricingService pricingService,
            MirroraDbContext context)
        {
            _pricingService = pricingService;
            _context = context;
        }

        [HttpPost("calculate")]
        public async Task<ActionResult<PricingResult>> Calculate(
            [FromBody] PricingRequest request)
        {
            if (request.WidthCm <= 0 || request.HeightCm <= 0)
            {
                return BadRequest("Width and height must be greater than zero.");
            }

            decimal deliveryCost = 0;

            if (request.DeliveryZoneId.HasValue)
            {
                var zone = await _context.DeliveryZones
                    .FirstOrDefaultAsync(x =>
                        x.Id == request.DeliveryZoneId.Value &&
                        x.IsActive);

                if (zone == null)
                {
                    return BadRequest("Invalid delivery zone.");
                }

                deliveryCost = zone.DeliveryCost;
            }

            var result = await _pricingService.CalculatePriceAsync(
                request.WidthCm,
                request.HeightCm,
                request.IncludeLed,
                request.IncludeFrame,
                deliveryCost
            );

            return Ok(result);
        }
    }

    public class PricingRequest
    {
        public decimal WidthCm { get; set; }

        public decimal HeightCm { get; set; }

        public bool IncludeLed { get; set; }

        public bool IncludeFrame { get; set; }

        public int? DeliveryZoneId { get; set; }
    }
}