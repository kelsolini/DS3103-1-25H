using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SportsWorldAPI.Context;
using SportsWorldAPI.Models;

namespace SportsWorldAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class VenueController(SWContext _sWContext) : ControllerBase
{
    // GET
    [HttpGet]
    public async Task<ActionResult<List<Venue>>> Get()
    {
        try
        {
            List<Venue> venues = await _sWContext.Venues.ToListAsync();
            return Ok(venues);
        }
        catch
        {
            return StatusCode(500, "Server error, when getting all venues");
        }
    }

    // GET BY ID
    [HttpGet]
    [Route("[action]/{id}")]
    public async Task<ActionResult<Venue>> GetById(int id)
    {
        try
        {
            Venue? venue = await _sWContext.Venues.FindAsync(id);
            if(venue != null)
            {
                return Ok(venue);
            }
            else
            {
                return NotFound();
            }
        }
        catch
        {
            return StatusCode(500, "Server error, when getting venue on id");
        }
    }

    // GET BY CAPACITY
    [HttpGet]
    [Route("[action]/{capacity}")]
    public async Task<ActionResult<List<Venue>>> GetByCapacity(int capacity)
    {
        try
        {
            List<Venue> venues = await _sWContext.Venues
            .Where(
                // Henter alle venues med kapasiteten til bruker (capacity) og over
                venue => venue.Capacity >= capacity
            )
            .ToListAsync();
        return Ok(venues);
        }
        catch
        {
            return StatusCode(500, "Server error, when searching for capacity");
        }
    }

    // PUT
    [HttpPut]
    public async Task<IActionResult> Put(Venue editedVenue)
    {
        try
        {
            _sWContext.Venues.Entry(editedVenue).State = EntityState.Modified;
            await _sWContext.SaveChangesAsync();
            // Returnerer slik at context kan oppdatere siden når bruker trykker edit
            return Ok(editedVenue);
        }
        catch
        {
            return StatusCode(500, "Server error, when saving edited venue");
        }
    }

    // POST
    [HttpPost]
    public async Task<ActionResult> Post(Venue newVenue)
    {
        try
        {
            _sWContext.Venues.Add(newVenue);
            await _sWContext.SaveChangesAsync();
            return CreatedAtAction("Get", new { id = newVenue.Id }, newVenue);
        }
        catch
        {
            return StatusCode(500, "Server error, when adding new venue");
        }
    }

    // DELETE
    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        try
        {
            Venue? venue = await _sWContext.Venues.FindAsync(id);
            if (venue != null)
            {
                _sWContext.Venues.Remove(venue);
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
            return StatusCode(500, "Server error when deleting venue");
        }
    }

}