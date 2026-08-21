
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Mirrora.API.Data;
using Mirrora.API.Models;

namespace Mirrora.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ProductsController : ControllerBase
    {
        private readonly MirroraDbContext _context;
        private readonly IWebHostEnvironment _environment;

        public ProductsController(
            MirroraDbContext context,
            IWebHostEnvironment environment)
        {
            _context = context;
            _environment = environment;
        }

        // ==========================================
        // GET ALL PRODUCTS
        // ==========================================

        [HttpGet]
        public async Task<IActionResult> GetProducts()
        {
            var products = await _context.Products
                .Include(x => x.Category)
                .Include(x => x.Shape)
                .Include(x => x.Frame)
                .Include(x => x.Images)
                .Select(product => new
                {
                    product.Id,
                    product.Name,
                    product.Description,
                    product.IsActive,

                    product.CategoryId,
                    Category = product.Category != null
                        ? product.Category.Name
                        : null,

                    product.ShapeId,
                    Shape = product.Shape != null
                        ? product.Shape.Name
                        : null,

                    product.FrameId,
                    Frame = product.Frame != null
                        ? product.Frame.Name
                        : null,

                    product.Price,
                    product.Stock,
                    product.WidthCm,
                    product.HeightCm,
                    product.HasLed,
                    product.IsForRent,
                    product.IsForSale,

                    Images = product.Images.Select(image => new
                    {
                        image.Id,
                        image.ImageUrl,
                        image.IsPrimary
                    })
                })
                .ToListAsync();

            return Ok(products);
        }

        // ==========================================
        // GET PRODUCT BY ID
        // ==========================================

        [HttpGet("{id}")]
        public async Task<IActionResult> GetProduct(int id)
        {
            var product = await _context.Products
                .Include(x => x.Category)
                .Include(x => x.Shape)
                .Include(x => x.Frame)
                .Include(x => x.Images)
                .FirstOrDefaultAsync(x => x.Id == id);

            if (product == null)
            {
                return NotFound("Product not found.");
            }

            return Ok(new
            {
                product.Id,
                product.Name,
                product.Description,
                product.IsActive,

                product.CategoryId,
                Category = product.Category?.Name,

                product.ShapeId,
                Shape = product.Shape?.Name,

                product.FrameId,
                Frame = product.Frame?.Name,

                product.Price,
                product.Stock,
                product.WidthCm,
                product.HeightCm,
                product.HasLed,

                product.IsForRent,
                product.IsForSale,

                Images = product.Images.Select(image => new
                {
                    image.Id,
                    image.ImageUrl,
                    image.IsPrimary
                })
            });
        }

        // ==========================================
        // CREATE PRODUCT
        // ==========================================

        [HttpPost]
        public async Task<ActionResult<Product>> CreateProduct(
            [FromBody] Product product)
        {
            var categoryExists = await _context.Categories
                .AnyAsync(x =>
                    x.Id == product.CategoryId &&
                    x.IsActive);

            if (!categoryExists)
            {
                return BadRequest("Invalid category.");
            }

            if (product.ShapeId.HasValue)
            {
                var shapeExists = await _context.Shapes
                    .AnyAsync(x =>
                        x.Id == product.ShapeId.Value &&
                        x.IsActive);

                if (!shapeExists)
                {
                    return BadRequest("Invalid shape.");
                }
            }

            if (product.FrameId.HasValue)
            {
                var frameExists = await _context.Frames
                    .AnyAsync(x =>
                        x.Id == product.FrameId.Value &&
                        x.IsActive);

                if (!frameExists)
                {
                    return BadRequest("Invalid frame.");
                }
            }

            product.Id = 0;
            product.CreatedAt = DateTime.UtcNow;

            _context.Products.Add(product);

            await _context.SaveChangesAsync();

            return CreatedAtAction(
                nameof(GetProduct),
                new { id = product.Id },
                product);
        }

        // ==========================================
        // EDIT PRODUCT
        // ==========================================

        [HttpPut("{id}")]
        public async Task<IActionResult> EditProduct(
            int id,
            [FromBody] Product updatedProduct)
        {
            var product = await _context.Products
                .FirstOrDefaultAsync(x => x.Id == id);

            if (product == null)
            {
                return NotFound("Product not found.");
            }

            var categoryExists = await _context.Categories
                .AnyAsync(x =>
                    x.Id == updatedProduct.CategoryId &&
                    x.IsActive);

            if (!categoryExists)
            {
                return BadRequest("Invalid category.");
            }

            if (updatedProduct.ShapeId.HasValue)
            {
                var shapeExists = await _context.Shapes
                    .AnyAsync(x =>
                        x.Id == updatedProduct.ShapeId.Value &&
                        x.IsActive);

                if (!shapeExists)
                {
                    return BadRequest("Invalid shape.");
                }
            }

            if (updatedProduct.FrameId.HasValue)
            {
                var frameExists = await _context.Frames
                    .AnyAsync(x =>
                        x.Id == updatedProduct.FrameId.Value &&
                        x.IsActive);

                if (!frameExists)
                {
                    return BadRequest("Invalid frame.");
                }
            }

            product.Name = updatedProduct.Name;
            product.Description = updatedProduct.Description;
            product.CategoryId = updatedProduct.CategoryId;
            product.ShapeId = updatedProduct.ShapeId;
            product.FrameId = updatedProduct.FrameId;
            product.Price = updatedProduct.Price;
            product.Stock = updatedProduct.Stock;
            product.WidthCm = updatedProduct.WidthCm;
            product.HeightCm = updatedProduct.HeightCm;
            product.HasLed = updatedProduct.HasLed;
            product.IsForRent = updatedProduct.IsForRent;
            product.IsForSale = updatedProduct.IsForSale;

            await _context.SaveChangesAsync();

            return Ok(new
            {
                product.Id,
                product.Name,
                product.Description,
                product.IsActive,
                product.CategoryId,
                product.ShapeId,
                product.FrameId,
                product.Price,
                product.Stock,
                product.WidthCm,
                product.HeightCm,
                product.HasLed,
                product.IsForRent,
                product.IsForSale
            });
        }

        // ==========================================
        // TOGGLE PRODUCT ACTIVE STATUS
        // (deactivate / reactivate)
        // ==========================================

        [HttpPatch("{id}/active")]
        public async Task<IActionResult> SetProductActive(
            int id,
            [FromBody] SetProductActiveRequest request)
        {
            var product = await _context.Products
                .FirstOrDefaultAsync(x => x.Id == id);

            if (product == null)
            {
                return NotFound("Product not found.");
            }

            product.IsActive = request.IsActive;

            await _context.SaveChangesAsync();

            return Ok(new
            {
                product.Id,
                product.IsActive
            });
        }

        // ==========================================
        // ADD PRODUCT IMAGE URL
        // ==========================================

        [HttpPost("{id}/images")]
        public async Task<IActionResult> AddImage(
            int id,
            [FromBody] AddProductImageRequest request)
        {
            var product = await _context.Products
                .FirstOrDefaultAsync(x => x.Id == id);

            if (product == null)
            {
                return NotFound("Product not found.");
            }

            if (string.IsNullOrWhiteSpace(request.ImageUrl))
            {
                return BadRequest("Image URL is required.");
            }

            if (!Uri.TryCreate(
                    request.ImageUrl,
                    UriKind.Absolute,
                    out var imageUri) ||
                (imageUri.Scheme != Uri.UriSchemeHttp &&
                 imageUri.Scheme != Uri.UriSchemeHttps))
            {
                return BadRequest(
                    "Please provide a valid image URL.");
            }

            // If this image is primary,
            // remove primary status from existing images.
            if (request.IsPrimary)
            {
                var existingImages = await _context.ProductImages
                    .Where(x => x.ProductId == id)
                    .ToListAsync();

                foreach (var existingImage in existingImages)
                {
                    existingImage.IsPrimary = false;
                }
            }

            var productImage = new ProductImage
            {
                ProductId = id,
                ImageUrl = request.ImageUrl,
                IsPrimary = request.IsPrimary
            };

            _context.ProductImages.Add(productImage);

            await _context.SaveChangesAsync();

            return Ok(new
            {
                productImage.Id,
                productImage.ProductId,
                productImage.ImageUrl,
                productImage.IsPrimary
            });
        }


        // ==========================================
        // DELETE PRODUCT IMAGE
        // ==========================================

        [HttpDelete("images/{imageId}")]
        public async Task<IActionResult> DeleteImage(int imageId)
        {
            var image = await _context.ProductImages
                .FirstOrDefaultAsync(x => x.Id == imageId);

            if (image == null)
            {
                return NotFound("Image not found.");
            }

            _context.ProductImages.Remove(image);

            await _context.SaveChangesAsync();

            return Ok(new
            {
                message = "Image deleted successfully."
            });
        }

        // ==========================================
        // EDIT PRODUCT IMAGE
        // ==========================================

        [HttpPut("images/{imageId}")]
        public async Task<IActionResult> EditImage(
            int imageId,
            [FromBody] EditProductImageRequest request)
        {
            var image = await _context.ProductImages
                .FirstOrDefaultAsync(x => x.Id == imageId);

            if (image == null)
            {
                return NotFound("Image not found.");
            }

            if (string.IsNullOrWhiteSpace(request.ImageUrl))
            {
                return BadRequest("Image URL is required.");
            }

            if (!Uri.TryCreate(
                    request.ImageUrl,
                    UriKind.Absolute,
                    out var imageUri) ||
                (imageUri.Scheme != Uri.UriSchemeHttp &&
                 imageUri.Scheme != Uri.UriSchemeHttps))
            {
                return BadRequest("Please provide a valid image URL.");
            }

            // If this image becomes primary,
            // remove primary status from other images.
            if (request.IsPrimary)
            {
                var otherImages = await _context.ProductImages
                    .Where(x =>
                        x.ProductId == image.ProductId &&
                        x.Id != imageId)
                    .ToListAsync();

                foreach (var otherImage in otherImages)
                {
                    otherImage.IsPrimary = false;
                }
            }

            image.ImageUrl = request.ImageUrl;
            image.IsPrimary = request.IsPrimary;

            await _context.SaveChangesAsync();

            return Ok(new
            {
                image.Id,
                image.ProductId,
                image.ImageUrl,
                image.IsPrimary
            });
        }


        // ==========================================
        // REQUEST MODELS
        // ==========================================

        public class AddProductImageRequest
        {
            public string ImageUrl { get; set; } = string.Empty;
            public bool IsPrimary { get; set; }
        }

        public class EditProductImageRequest
        {
            public string ImageUrl { get; set; } = string.Empty;
            public bool IsPrimary { get; set; }
        }

        public class SetProductActiveRequest
        {
            public bool IsActive { get; set; }
        }
    }
}

