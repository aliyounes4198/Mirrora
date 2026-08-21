namespace Mirrora.API.Models
{
    public class ProductVariant
    {
        public int Id { get; set; }

        // Product
        public int ProductId { get; set; }
        public Product Product { get; set; } = null!;

        // Shape
        public int ShapeId { get; set; }
        public Shape Shape { get; set; } = null!;

        // Frame
        public int? FrameId { get; set; }
        public Frame? Frame { get; set; }

        // Exact dimensions in centimeters
        public decimal Width { get; set; }

        public decimal Height { get; set; }

        // Whether this specific configuration is available
        public bool IsAvailable { get; set; } = true;
    }
}