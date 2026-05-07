using SportsWorldAPI.Interfaces;
using System.ComponentModel.DataAnnotations;

namespace SportsWorldAPI.Models
{
    public class Finance : IFinance
    {
        [Key]  // Setter pk
        public int Id { get; set; } = 1; // Passer på at raden altid har id 1, slik at man ungår flere rader

        public int MoneyLeft { get; set; }
        public int NumberOfPurchases { get; set; }
        public int MoneySpent { get; set; }
    }
}
