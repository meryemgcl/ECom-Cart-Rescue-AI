using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.DependencyInjection;
using System.Text.Json;

// C# .NET Core Inventory and Warehouse Management System (WMS)
// This service simulates an enterprise backend that checks and reserves stock
// when a user tries to checkout.

var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

app.MapPost("/api/inventory/reserve", async (HttpContext context) =>
{
    // If the inventory database (SQL Server) is locked, this might fail.
    // If it fails, the frontend receives a 500 error, resulting in a drop-off.
    // Our Python AI Analyzer would catch this and tell the Developer to check the C# WMS logs.

    var response = new 
    {
        Status = "Success",
        Message = "Inventory reserved successfully.",
        StockRemaining = 12
    };

    context.Response.ContentType = "application/json";
    await JsonSerializer.SerializeAsync(context.Response.Body, response);
});

app.Run("http://0.0.0.0:5000");
