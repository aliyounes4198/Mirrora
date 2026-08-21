using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Mirrora.API.Migrations
{
    /// <inheritdoc />
    public partial class AddInstallationCost : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<decimal>(
                name: "InstallationCost",
                table: "PricingSettings",
                type: "decimal(18,2)",
                nullable: false,
                defaultValue: 0m);

            migrationBuilder.UpdateData(
                table: "PricingSettings",
                keyColumn: "Id",
                keyValue: 1,
                column: "InstallationCost",
                value: 0m);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "InstallationCost",
                table: "PricingSettings");
        }
    }
}
