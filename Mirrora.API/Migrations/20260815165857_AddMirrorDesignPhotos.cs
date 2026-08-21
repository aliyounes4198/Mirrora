using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace Mirrora.API.Migrations
{
    /// <inheritdoc />
    public partial class AddMirrorDesignPhotos : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "ImageUrl",
                table: "Frames",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");

            migrationBuilder.InsertData(
                table: "Frames",
                columns: new[] { "Id", "ImageUrl", "IsActive", "Name" },
                values: new object[,]
                {
                    { 1, "/images/frames/frameless.jpg", true, "Frameless" },
                    { 2, "/images/frames/black.jpg", true, "Black" },
                    { 3, "/images/frames/gold.jpg", true, "Gold" },
                    { 4, "/images/frames/silver.jpg", true, "Silver" },
                    { 5, "/images/frames/wood.jpg", true, "Wood" },
                    { 6, "/images/frames/grouped.jpg", true, "Grouped Mirror Design" },
                    { 7, "/images/frames/events.jpg", true, "Events" }
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DeleteData(
                table: "Frames",
                keyColumn: "Id",
                keyValue: 1);

            migrationBuilder.DeleteData(
                table: "Frames",
                keyColumn: "Id",
                keyValue: 2);

            migrationBuilder.DeleteData(
                table: "Frames",
                keyColumn: "Id",
                keyValue: 3);

            migrationBuilder.DeleteData(
                table: "Frames",
                keyColumn: "Id",
                keyValue: 4);

            migrationBuilder.DeleteData(
                table: "Frames",
                keyColumn: "Id",
                keyValue: 5);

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
        }
    }
}
