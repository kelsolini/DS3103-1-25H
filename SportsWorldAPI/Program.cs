using Microsoft.EntityFrameworkCore;
using SportsWorldAPI.Context;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

// Database konfigurasjon
builder.Services.AddDbContext<SWContext>(
    options => options.UseSqlite("Data Source=Database/SW.db")
);

// CORS konfugurasjon
builder.Services.AddCors(
    options =>
    {
        options.AddPolicy("AllowAll",
            policy => policy
                .AllowAnyOrigin()
                .AllowAnyMethod()
                .AllowAnyHeader()
        );
    }
);

builder.Services.AddControllers();
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

var app = builder.Build();

app.UseCors("AllowAll");

// Setter index.html til default når siden lastes inn
DefaultFilesOptions options = new DefaultFilesOptions();
options.DefaultFileNames.Add("index.html");
app.UseDefaultFiles(options);

app.UseStaticFiles();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();

app.UseAuthorization();

app.MapControllers();

app.Run();
