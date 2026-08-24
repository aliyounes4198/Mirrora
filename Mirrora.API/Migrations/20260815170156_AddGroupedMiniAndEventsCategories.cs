using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace Mirrora.API.Migrations
{
    /// <inheritdoc />
    public partial class AddGroupedMiniAndEventsCategories : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DeleteData(
                table: "Frames",
                keyColumn: "Id",
                keyValue: 6);

            migrationBuilder.DeleteData(
                table: "Frames",
                keyColumn: "Id",
                keyValue: 7);

            migrationBuilder.DropColumn(
                name: "ImageUrl",
                table: "Frames");

            migrationBuilder.InsertData(
                table: "Categories",
                columns: new[] { "Id", "Description", "IsActive", "Name" },
                values: new object[,]
                {
                    { 8, null, true, "Grouped Mirrors" },
                    { 9, null, true, "Mini Mirrors" },
                    { 10, null, true, "Events" }
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DeleteData(
                table: "Categories",
                keyColumn: "Id",
                keyValue: 8);

            migrationBuilder.DeleteData(
                table: "Categories",
                keyColumn: "Id",
                keyValue: 9);

            migrationBuilder.DeleteData(
                table: "Categories",
                keyColumn: "Id",
                keyValue: 10);

            migrationBuilder.AddColumn<string>(
                name: "ImageUrl",
                table: "Frames",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");

            migrationBuilder.UpdateData(
                table: "Frames",
                keyColumn: "Id",
                keyValue: 1,
                column: "ImageUrl",
                value: "/images/frames/frameless.jpg");

            migrationBuilder.UpdateData(
                table: "Frames",
                keyColumn: "Id",
                keyValue: 2,
                column: "ImageUrl",
                value: "/images/frames/black.jpg");

            migrationBuilder.UpdateData(
                table: "Frames",
                keyColumn: "Id",
                keyValue: 3,
                column: "ImageUrl",
                value: "/images/frames/gold.jpg");

            migrationBuilder.UpdateData(
                table: "Frames",
                keyColumn: "Id",
                keyValue: 4,
                column: "ImageUrl",
                value: "/images/frames/silver.jpg");

            migrationBuilder.UpdateData(
                table: "Frames",
                keyColumn: "Id",
                keyValue: 5,
                column: "ImageUrl",
                value: "/images/frames/wood.jpg");

            migrationBuilder.InsertData(
                table: "Frames",
                columns: new[] { "Id", "ImageUrl", "IsActive", "Name" },
                values: new object[,]
                {
                    { 6, "/images/frames/grouped.jpg", true, "Grouped Mirror Design" },
                    { 7, "/images/frames/events.jpg", true, "Events" }
                });
        }
    }
}
