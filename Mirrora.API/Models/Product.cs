using System.ComponentModel.DataAnnotations.Schema;

namespace Mirrora.API.Models
{
    public class Product
    {
        public int Id { get; set; }


        // ==========================================
        // BASIC PRODUCT INFORMATION
        // ==========================================

        public string Name { get; set; } = string.Empty;

        public string? Description { get; set; }

        public bool IsActive { get; set; } = true;

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;


        // ==========================================
        // CATEGORY
        // ==========================================

        public int CategoryId { get; set; }

        [ForeignKey(nameof(CategoryId))]
        public Category? Category { get; set; }


        // ==========================================
        // SHAPE
        // ==========================================

        public int? ShapeId { get; set; }

        [ForeignKey(nameof(ShapeId))]
        public Shape? Shape { get; set; }


        // ==========================================
        // FRAME
        // ==========================================

        public int? FrameId { get; set; }

        [ForeignKey(nameof(FrameId))]
        public Frame? Frame { get; set; }


        // ==========================================
        // PRODUCT DETAILS
        // ==========================================

        public decimal Price { get; set; }

        public int Stock { get; set; }


        // ==========================================
        // DIMENSIONS
        // ==========================================

        public decimal? WidthCm { get; set; }

        public decimal? HeightCm { get; set; }


        // ==========================================
        // LED
        // ==========================================

        public bool HasLed { get; set; }


        // ==========================================
        // MAIN IMAGE
        // ==========================================

        public string? ImageUrl { get; set; }


        // ==========================================
        // EVENTS
        // ==========================================

        public bool IsForRent { get; set; }

        public bool IsForSale { get; set; } = true;


        // ==========================================
        // PRODUCT IMAGES
        // ==========================================

        public ICollection<ProductImage> Images { get; set; }
            = new List<ProductImage>();
    }
}