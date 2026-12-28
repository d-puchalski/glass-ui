using GlassUI;
using GlassUI.Showcase.Components;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddRazorComponents();
builder.Services.AddGlassUI(options =>
{
    options.DefaultTheme = "light";
    options.DefaultAccent = "navy";
});

var app = builder.Build();

if (!app.Environment.IsDevelopment())
{
    app.UseHsts();
}

app.UseStaticFiles();
app.UseAntiforgery();

app.MapStaticAssets();
app.MapGlassUI();
app.MapRazorComponents<App>();

app.Run();
