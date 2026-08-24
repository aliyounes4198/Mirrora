namespace Mirrora.API.Models
{
    public class DeliveryZone
    {
        public int Id { get; set; }

        public string Name { get; set; } = string.Empty;

        public decimal DeliveryCost { get; set; }

        public bool IsActive { get; set; } = true;
    }
}