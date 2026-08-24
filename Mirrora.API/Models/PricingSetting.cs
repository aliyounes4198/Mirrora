namespace Mirrora.API.Models
{
    public class PricingSetting
    {
        public int Id { get; set; }

        // Mirror pricing
        public decimal MirrorPricePerSquareMeter { get; set; }

        public decimal MirrorMultiplier { get; set; }

        public decimal LaborPercentage { get; set; }

        // LED pricing
        public decimal LedPricePerMeter { get; set; }

        public decimal LedMarkupPercentage { get; set; }

        // Frame pricing
        public decimal FrameMarkupPercentage { get; set; }

       

        public bool IsActive { get; set; } = true;

        public DateTime UpdatedAt { get; set; }
    }
}