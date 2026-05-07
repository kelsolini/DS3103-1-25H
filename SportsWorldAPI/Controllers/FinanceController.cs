using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SportsWorldAPI.Context;
using SportsWorldAPI.Models;

namespace SportsWorldAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class FinanceController : ControllerBase
{
    private readonly SWContext _sWContext;

    public FinanceController(SWContext sWContext)
    {
        _sWContext = sWContext;
    }

    // GET: api/finance
    // fått hjelp løsning av ki gpt-5 
    // prompt "hei, hvordan kan jeg tvinge min controller i c# med ef core til å kunn returnere 1 row?"
    [HttpGet]
    public async Task<ActionResult<Finance>> Get()
    {
        try
        {
            var finance = await _sWContext.Finances.FindAsync(1);
            if (finance == null)
            {
                finance = new Finance { Id = 1, MoneyLeft = 0, NumberOfPurchases = 0, MoneySpent = 0 };
                await _sWContext.Finances.AddAsync(finance);
                await _sWContext.SaveChangesAsync();
            }

            return Ok(finance);
        }
        catch
        {
            return StatusCode(500, "Server error while getting finance object");
        }
    }

    // PUT: api/finance
    [HttpPut]
    public async Task<IActionResult> Put(Finance editedFinance)
    {
        try
        {
            var existingFinance = await _sWContext.Finances.SingleOrDefaultAsync();

            if (existingFinance == null)
            {
                // No row yet, create it
                await _sWContext.Finances.AddAsync(editedFinance);
            }
            else
            {
                // Row exists, update
                _sWContext.Entry(existingFinance).CurrentValues.SetValues(editedFinance);
            }

            await _sWContext.SaveChangesAsync();
            return NoContent();
        }
        catch
        {
            return StatusCode(500, "Server error while updating finance");
        }
    }
}
