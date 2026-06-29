using HidroboPetAdopt.Api.Data;
using HidroboPetAdopt.Api.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace HidroboPetAdopt.Api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AdopcionesController : ControllerBase
    {
        private readonly AppDbContext _context;

        public AdopcionesController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<Adopcion>>> GetAdopciones()
        {
            return await _context.Adopciones.ToListAsync();
        }

        [HttpPost]
        public async Task<ActionResult<Adopcion>> CrearAdopcion(Adopcion adopcion)
        {
            adopcion.Fecha = DateTime.Now;
            adopcion.Estado = "APROBADO";

            _context.Adopciones.Add(adopcion);
            await _context.SaveChangesAsync();

            return Ok(adopcion);
        }
    }
}