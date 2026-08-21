using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Mirrora.API.Data;
using Mirrora.API.Models;

namespace Mirrora.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class FramesController : ControllerBase
    {
        private readonly MirroraDbContext _context;

        public FramesController(MirroraDbContext context)
        {
            _context = context;
        }

        // GET: api/Frames
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Frame>>> GetFrames()
        {
            return await _context.Frames
                .OrderBy(x => x.Id)
                .ToListAsync();
        }

        // GET: api/Frames/1
        [HttpGet("{id}")]
        public async Task<ActionResult<Frame>> GetFrame(int id)
        {
            var frame = await _context.Frames.FindAsync(id);

            if (frame == null)
                return NotFound();

            return frame;
        }

        // POST: api/Frames
        [HttpPost]
        public async Task<ActionResult<Frame>> CreateFrame(Frame frame)
        {
            if (string.IsNullOrWhiteSpace(frame.Name))
                return BadRequest("Frame name is required.");

            frame.Id = 0;
            frame.IsActive = true;

            _context.Frames.Add(frame);
            await _context.SaveChangesAsync();

            return CreatedAtAction(
                nameof(GetFrame),
                new { id = frame.Id },
                frame
            );
        }

        // PUT: api/Frames/1
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateFrame(
            int id,
            Frame updatedFrame)
        {
            var frame = await _context.Frames.FindAsync(id);

            if (frame == null)
                return NotFound();

            if (string.IsNullOrWhiteSpace(updatedFrame.Name))
                return BadRequest("Frame name is required.");

            frame.Name = updatedFrame.Name;
            frame.IsActive = updatedFrame.IsActive;

            await _context.SaveChangesAsync();

            return Ok(frame);
        }

        // DELETE: api/Frames/1
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteFrame(int id)
        {
            var frame = await _context.Frames.FindAsync(id);

            if (frame == null)
                return NotFound();

            // We deactivate instead of permanently deleting.
            frame.IsActive = false;

            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
}
