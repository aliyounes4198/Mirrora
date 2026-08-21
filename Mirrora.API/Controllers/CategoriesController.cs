using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Mirrora.API.Data;
using Mirrora.API.Models;

namespace Mirrora.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CategoriesController : ControllerBase
    {
        private readonly MirroraDbContext _context;

        public CategoriesController(MirroraDbContext context)
        {
            _context = context;
        }

        // GET: api/Categories
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Category>>> GetCategories()
        {
            var categories = await _context.Categories
                .ToListAsync();

            return Ok(categories);
        }

        // PATCH: api/Categories/{id}/image
        [HttpPatch("{id}/image")]
        public async Task<IActionResult> UpdateCategoryImage(
            int id,
            [FromBody] CategoryImageRequest request)
        {
            var category = await _context.Categories
                .FirstOrDefaultAsync(c => c.Id == id);

            if (category == null)
            {
                return NotFound(new
                {
                    message = "Category not found."
                });
            }

            if (string.IsNullOrWhiteSpace(request.ImageUrl))
            {
                return BadRequest(new
                {
                    message = "Image URL is required."
                });
            }

            category.ImageUrl = request.ImageUrl.Trim();

            await _context.SaveChangesAsync();

            return Ok(category);
        }
    }

    public class CategoryImageRequest
    {
        public string ImageUrl { get; set; } = string.Empty;
    }
}