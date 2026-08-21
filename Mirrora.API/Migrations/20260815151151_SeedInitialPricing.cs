using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Mirrora.API.Migrations
{
    /// <inheritdoc />
    public partial class SeedInitialPricing : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.InsertData(
                table: "PricingSettings",
                columns: new[] { "Id", "FrameMarkupPercentage", "IsActive", "LaborPercentage", "LedMarkupPercentage", "LedPricePerMeter", "MirrorMultiplier", "MirrorPricePerSquareMeter", "UpdatedAt" },
                values: new object[] { 1, 30m, true, 26.05m, 300m, 1m, 2m, 25m, new DateTime(2026, 8, 15, 15, 11, 51, 29, DateTimeKind.Utc).AddTicks(9076) });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DeleteData(
                table: "PricingSettings",
                keyColumn: "Id",
                keyValue: 1);
        }
    }
}
