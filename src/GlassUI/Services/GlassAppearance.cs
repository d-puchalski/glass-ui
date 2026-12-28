using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.Options;

namespace GlassUI.Services;

public sealed class GlassUIOptions
{
    public string DefaultTheme { get; set; } = "light";
    public string DefaultAccent { get; set; } = "navy";
    public string ThemeCookieName { get; set; } = "glassui.theme";
    public string AccentCookieName { get; set; } = "glassui.accent";
    public string SettingsEndpoint { get; set; } = "/glass-ui/settings";
}

public sealed class GlassAppearance(
    IHttpContextAccessor httpContextAccessor,
    IOptions<GlassUIOptions> options)
{
    public static readonly string[] Themes = ["light", "dim", "dark"];

    public static readonly string[] Accents =
    [
        "navy", "mono", "blue", "sky", "azure", "ocean", "royal", "purple", "amethyst",
        "pink", "burgundy", "orange", "bronze", "gold", "green", "emerald", "teal",
    ];

    public GlassUIOptions Options => options.Value;

    public string Theme
    {
        get
        {
            var raw = httpContextAccessor.HttpContext?.Request.Cookies[Options.ThemeCookieName];
            return Themes.Contains(raw) ? raw! : Options.DefaultTheme;
        }
    }

    public string Accent
    {
        get
        {
            var raw = httpContextAccessor.HttpContext?.Request.Cookies[Options.AccentCookieName];
            return Accents.Contains(raw) ? raw! : Options.DefaultAccent;
        }
    }

    public static string AccentLabel(string accent, string lang = "en") => (lang.ToLowerInvariant(), accent) switch
    {
        ("pl", "navy") => "Granatowy",
        ("pl", "mono") => "Monochromatyczny",
        ("pl", "blue") => "Niebieski",
        ("pl", "sky") => "Błękitny",
        ("pl", "azure") => "Lazurowy",
        ("pl", "ocean") => "Oceaniczny",
        ("pl", "royal") => "Królewski",
        ("pl", "purple") => "Fioletowy",
        ("pl", "amethyst") => "Ametystowy",
        ("pl", "pink") => "Różowy",
        ("pl", "burgundy") => "Bordowy",
        ("pl", "orange") => "Pomarańczowy",
        ("pl", "bronze") => "Brązowy",
        ("pl", "gold") => "Złoty",
        ("pl", "green") => "Zielony",
        ("pl", "emerald") => "Szmaragdowy",
        ("pl", "teal") => "Morski",
        (_, "mono") => "Monochrome",
        (_, "blue") => "Blue",
        (_, "sky") => "Sky",
        (_, "azure") => "Azure",
        (_, "ocean") => "Ocean",
        (_, "royal") => "Royal",
        (_, "purple") => "Purple",
        (_, "amethyst") => "Amethyst",
        (_, "pink") => "Pink",
        (_, "burgundy") => "Burgundy",
        (_, "orange") => "Orange",
        (_, "bronze") => "Bronze",
        (_, "gold") => "Gold",
        (_, "green") => "Green",
        (_, "emerald") => "Emerald",
        (_, "teal") => "Teal",
        _ => "Navy",
    };
}
