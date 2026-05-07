using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SportsWorldAPI.Context;
using SportsWorldAPI.Models;

namespace SportsWorldAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AthleteController(SWContext _sWContext) : ControllerBase
{
    // GET ALL
    [HttpGet]
    public async Task<ActionResult<List<Athlete>>> Get()
    {
        try
        {
            List<Athlete> athletes = await _sWContext.Atheletes.ToListAsync();
            return Ok(athletes);
        }
        catch
        {
            return StatusCode(500, "Server error, when getting all athletes");
        }
    }

    // GET BY ID
    [HttpGet]
    [Route("[action]/{id}")]
    public async Task<ActionResult<Athlete>> GetById(int id)
    {
        try
        {
            Athlete? athlete = await _sWContext.Atheletes.FindAsync(id);
            if(athlete != null)
            {
                return Ok(athlete);
            }
            else
            {
                return NotFound();
            }
        }
        catch
        {
            return StatusCode(500, "Server error when getting athlete on id");
        }
    }

    // PUT
    [HttpPut]
    public async Task<IActionResult> Put(Athlete editedAthlete)
    {
        try
        {
            _sWContext.Atheletes.Entry(editedAthlete).State = EntityState.Modified;
            await _sWContext.SaveChangesAsync();
            return Ok(editedAthlete);
        }
        catch
        {
            return StatusCode(500, "Server error when saving edited athlete");
        }
    }

    // POST
    [HttpPost]
    public async Task<ActionResult> Post(Athlete newAthlete)
    {
        try
        {
            _sWContext.Atheletes.Add(newAthlete);
            await _sWContext.SaveChangesAsync();
            return CreatedAtAction("Get", new { id = newAthlete.Id }, newAthlete);
        }
        catch
        {
            return StatusCode(500, "Server error while adding new athlete");
        }
    }

    // DELETE
    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        try
        {
            Athlete? athlete = await _sWContext.Atheletes.FindAsync(id);
            if (athlete != null)
            {
                _sWContext.Atheletes.Remove(athlete);
                await _sWContext.SaveChangesAsync();
                return NoContent();
            }
            else
            {
                return NotFound();
            }
        }
        catch
        {
            return StatusCode(500, "Server error when deleting athlete");
        }
    }

}