namespace HidroboPetAdopt.Api.Models
{
    public class Adopcion
    {
        public int Id { get; set; }
        public string Nombre { get; set; } = string.Empty;
        public string Cedula { get; set; } = string.Empty;
        public string Telefono { get; set; } = string.Empty;
        public string Mascota { get; set; } = string.Empty;
        public DateTime Fecha { get; set; } = DateTime.Now;
        public string Estado { get; set; } = "APROBADO";
    }
}