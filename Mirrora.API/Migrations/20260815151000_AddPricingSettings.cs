using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Mirrora.API.Migrations
{
    /// <inheritdoc />
    public partial class AddPricingSettings : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "PricingSettings",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    MirrorPricePerSquareMeter = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    MirrorMultiplier = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    LaborPercentage = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    LedPricePerMeter = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    LedMarkupPercentage = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    FrameMarkupPercentage = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    IsActive = table.Column<bool>(type: "bit", nullable: false),
                    UpdatedAt = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_PricingSettings", x => x.Id);
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "PricingSettings");
        }
    }
}
