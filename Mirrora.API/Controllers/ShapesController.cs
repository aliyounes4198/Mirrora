using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Mirrora.API.Data;
using Mirrora.API.Models;

namespace Mirrora.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ShapesController : ControllerBase
    {
        private readonly MirroraDbContext _context;

        public ShapesController(MirroraDbContext context)
        {
            _context = context;
        }

        // GET: api/Shapes
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Shape>>> GetShapes()
        {
            return await _context.Shapes
                .OrderBy(x => x.Id)
                .ToListAsync();
        }

        // GET: api/Shapes/1
        [HttpGet("{id}")]
        public async Task<ActionResult<Shape>> GetShape(int id)
        {
            var shape = await _context.Shapes.FindAsync(id);

            if (shape == null)
                return NotFound();

            return shape;
        }

        // POST: api/Shapes
        [HttpPost]
        public async Task<ActionResult<Shape>> CreateShape(Shape shape)
        {
            if (string.IsNullOrWhiteSpace(shape.Name))
                return BadRequest("Shape name is required.");

            shape.Id = 0;
            shape.IsActive = true;

            _context.Shapes.Add(shape);
            await _context.SaveChangesAsync();

            return CreatedAtAction(
                nameof(GetShape),
                new { id = shape.Id },
                shape
            );
        }

        // PUT: api/Shapes/1
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateShape(
            int id,
            Shape updatedShape)
        {
            var shape = await _context.Shapes.FindAsync(id);

            if (shape == null)
                return NotFound();

            if (string.IsNullOrWhiteSpace(updatedShape.Name))
                return BadRequest("Shape name is required.");

            shape.Name = updatedShape.Name;
            shape.IsActive = updatedShape.IsActive;

            await _context.SaveChangesAsync();

            return Ok(shape);
        }

        // DELETE: api/Shapes/1
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteShape(int id)
        {
            var shape = await _context.Shapes.FindAsync(id);

            if (shape == null)
                return NotFound();

            // We deactivate instead of permanently deleting.
            shape.IsActive = false;

            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
}