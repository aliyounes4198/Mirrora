using Microsoft.EntityFrameworkCore;
using Mirrora.API.Models;

namespace Mirrora.API.Data
{
    public class MirroraDbContext : DbContext
    {
        public MirroraDbContext(DbContextOptions<MirroraDbContext> options)
            : base(options)
        {
        }

        public DbSet<Category> Categories { get; set; }
        public DbSet<Product> Products { get; set; }
        public DbSet<ProductImage> ProductImages { get; set; }
        public DbSet<Shape> Shapes { get; set; }
        public DbSet<Frame> Frames { get; set; }
        public DbSet<ProductVariant> ProductVariants { get; set; }
        public DbSet<PricingSetting> PricingSettings { get; set; }
        public DbSet<DeliveryZone> DeliveryZones { get; set; }
   

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // ==========================================
            // PRODUCT → PRODUCT IMAGES
            // ==========================================

            modelBuilder.Entity<ProductImage>()
                .HasOne(x => x.Product)
                .WithMany(x => x.Images)
                .HasForeignKey(x => x.ProductId)
                .OnDelete(DeleteBehavior.Cascade);


            // ==========================================
            // INITIAL MIRROR PRICING
            // ==========================================

            modelBuilder.Entity<PricingSetting>().HasData(
                new PricingSetting
                {
                    Id = 1,
                    MirrorPricePerSquareMeter = 25,
                    MirrorMultiplier = 2,
                    LaborPercentage = 26.05m,
                    LedPricePerMeter = 1,
                    LedMarkupPercentage = 300,
                    FrameMarkupPercentage = 30,
                    IsActive = true,
                    UpdatedAt = new DateTime(2026, 8, 15)
                }
            );


            // ==========================================
            // INITIAL DELIVERY ZONES
            // ==========================================

            modelBuilder.Entity<DeliveryZone>().HasData(
                new DeliveryZone
                {
                    Id = 1,
                    Name = "Beirut",
                    DeliveryCost = 20,
                    IsActive = true
                },
                new DeliveryZone
                {
                    Id = 2,
                    Name = "Mount Lebanon",
                    DeliveryCost = 20,
                    IsActive = true
                },
                new DeliveryZone
                {
                    Id = 3,
                    Name = "North Lebanon",
                    DeliveryCost = 20,
                    IsActive = true
                },
                new DeliveryZone
                {
                    Id = 4,
                    Name = "South Lebanon",
                    DeliveryCost = 20,
                    IsActive = true
                },
                new DeliveryZone
                {
                    Id = 5,
                    Name = "Bekaa",
                    DeliveryCost = 20,
                    IsActive = true
                }
            );


            // ==========================================
            // MIRRORA CATEGORIES
            // ==========================================

            modelBuilder.Entity<Category>().HasData(
                new Category
                {
                    Id = 1,
                    Name = "Frameless Mirrors"
                },
                new Category
                {
                    Id = 2,
                    Name = "Framed Mirrors"
                },
                new Category
                {
                    Id = 3,
                    Name = "LED Mirrors"
                },
                new Category
                {
                    Id = 4,
                    Name = "Decorative Mirrors"
                },
                new Category
                {
                    Id = 5,
                    Name = "Bathroom Mirrors"
                },
                new Category
                {
                    Id = 6,
                    Name = "Full-Length Mirrors"
                },
                new Category
                {
                    Id = 7,
                    Name = "Custom Mirrors"
                },
                new Category
                {
                    Id = 8,
                    Name = "Grouped Mirrors"
                },
                new Category
                {
                    Id = 9,
                    Name = "Mini Mirrors"
                },
                new Category
                {
                    Id = 10,
                    Name = "Events"
                }
            );


            // ==========================================
            // MIRROR SHAPES
            // ==========================================

            modelBuilder.Entity<Shape>().HasData(
                new Shape
                {
                    Id = 1,
                    Name = "Round",
                    IsActive = true
                },
                new Shape
                {
                    Id = 2,
                    Name = "Oval",
                    IsActive = true
                },
                new Shape
                {
                    Id = 3,
                    Name = "Square",
                    IsActive = true
                },
                new Shape
                {
                    Id = 4,
                    Name = "Rectangle",
                    IsActive = true
                },
                new Shape
                {
                    Id = 5,
                    Name = "Arch",
                    IsActive = true
                },
                new Shape
                {
                    Id = 6,
                    Name = "Irregular",
                    IsActive = true
                }
            );


            // ==========================================
            // MIRROR FRAMES
            // ==========================================

            modelBuilder.Entity<Frame>().HasData(
                new Frame
                {
                    Id = 1,
                    Name = "Frameless",
                    IsActive = true
                },
                new Frame
                {
                    Id = 2,
                    Name = "Black",
                    IsActive = true
                },
                new Frame
                {
                    Id = 3,
                    Name = "Gold",
                    IsActive = true
                },
                new Frame
                {
                    Id = 4,
                    Name = "Silver",
                    IsActive = true
                },
                new Frame
                {
                    Id = 5,
                    Name = "Wood",
                    IsActive = true
                }
            );
        }
    }
}