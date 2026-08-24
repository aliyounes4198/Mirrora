using Microsoft.EntityFrameworkCore;
using Mirrora.API.Data;

namespace Mirrora.API.Services
{
    public class PricingService
    {
        private readonly MirroraDbContext _context;

        public PricingService(MirroraDbContext context)
        {
            _context = context;
        }

        public async Task<PricingResult> CalculatePriceAsync(
            decimal widthCm,
            decimal heightCm,
            bool includeLed,
            bool includeFrame,
            decimal deliveryCost = 0)
        {
            // Convert centimeters to meters
            decimal widthM = widthCm / 100;
            decimal heightM = heightCm / 100;

            // Calculate mirror area
            decimal area = widthM * heightM;

            // Get active pricing settings
            var settings = await _context.PricingSettings
                .FirstAsync(x => x.IsActive);

            // Base mirror price
            decimal mirrorPrice =
                area *
                settings.MirrorPricePerSquareMeter *
                settings.MirrorMultiplier;

            // Labor
            decimal labor =
                mirrorPrice *
                (settings.LaborPercentage / 100);

            // LED
            decimal ledCost = 0;

            if (includeLed)
            {
                // LED follows the mirror perimeter
                decimal perimeter = 2 * (widthM + heightM);

                // Actual LED cost
                decimal actualLedCost =
                    perimeter * settings.LedPricePerMeter;

                // Add LED markup
                ledCost =
                    actualLedCost +
                    (actualLedCost *
                    (settings.LedMarkupPercentage / 100));
            }

            // Frame
            decimal frameCost = 0;

            if (includeFrame)
            {
                // Temporary frame estimate.
                // We will build the real frame pricing system later.
                decimal perimeter = 2 * (widthM + heightM);

                decimal estimatedFrameCost = perimeter;

                frameCost =
                    estimatedFrameCost +
                    (estimatedFrameCost *
                    (settings.FrameMarkupPercentage / 100));
            }

            // Total
            decimal total =
                mirrorPrice +
                labor +
                ledCost +
                frameCost +
                deliveryCost;

            return new PricingResult
            {
                WidthCm = widthCm,
                HeightCm = heightCm,
                AreaSquareMeters = area,
                MirrorPrice = mirrorPrice,
                LaborCost = labor,
                LedCost = ledCost,
                FrameCost = frameCost,
                DeliveryCost = deliveryCost,
                Total = total
            };
        }
    }

    public class PricingResult
    {
        public decimal WidthCm { get; set; }

        public decimal HeightCm { get; set; }

        public decimal AreaSquareMeters { get; set; }

        public decimal MirrorPrice { get; set; }

        public decimal LaborCost { get; set; }

        public decimal LedCost { get; set; }

        public decimal FrameCost { get; set; }

        public decimal DeliveryCost { get; set; }

        public decimal Total { get; set; }
    }
}