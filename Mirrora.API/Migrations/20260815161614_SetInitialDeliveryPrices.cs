using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace Mirrora.API.Migrations
{
    /// <inheritdoc />
    public partial class SetInitialDeliveryPrices : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "DeliveryZones",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Name = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    DeliveryCost = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    IsActive = table.Column<bool>(type: "bit", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_DeliveryZones", x => x.Id);
                });

            migrationBuilder.InsertData(
                table: "DeliveryZones",
                columns: new[] { "Id", "DeliveryCost", "IsActive", "Name" },
                values: new object[,]
                {
                    { 1, 20m, true, "Beirut" },
                    { 2, 20m, true, "Mount Lebanon" },
                    { 3, 20m, true, "North Lebanon" },
                    { 4, 20m, true, "South Lebanon" },
                    { 5, 20m, true, "Bekaa" }
                });

            migrationBuilder.UpdateData(
                table: "PricingSettings",
                keyColumn: "Id",
                keyValue: 1,
                column: "InstallationCost",
                value: 10m);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "DeliveryZones");

            migrationBuilder.UpdateData(
                table: "PricingSettings",
                keyColumn: "Id",
                keyValue: 1,
                column: "InstallationCost",
                value: 0m);
        }
    }
}
