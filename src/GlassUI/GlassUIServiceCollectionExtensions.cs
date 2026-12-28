using GlassUI.Services;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Routing;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Options;

namespace GlassUI;

public static class GlassUIServiceCollectionExtensions
{
    /// <summary>
    /// Registers GlassUI theme and accent appearance services.
    /// </summary>
    public static IServiceCollection AddGlassUI(
        this IServiceCollection services,
        Action<GlassUIOptions>? configure = null)
    {
        services.AddHttpContextAccessor();
        services.AddOptions<GlassUIOptions>();
        if (configure is not null)
        {
            services.Configure(configure);
        }

        services.AddScoped<GlassAppearance>();
        return services;
    }

    /// <summary>
    /// Maps the GET endpoint that persists light/dark theme and color accent in cookies
    /// and redirects back to the caller page.
    /// </summary>
    public static IEndpointRouteBuilder MapGlassUI(this IEndpointRouteBuilder endpoints)
    {
        var opts = endpoints.ServiceProvider.GetRequiredService<IOptions<GlassUIOptions>>().Value;

        endpoints.MapGet(opts.SettingsEndpoint, (
            HttpContext http,
            string? theme,
            string? accent,
            string? from) =>
        {
            var cookie = new CookieOptions
            {
                Expires = DateTimeOffset.UtcNow.AddYears(1),
                HttpOnly = false,
                SameSite = SameSiteMode.Lax,
                IsEssential = true,
            };

            if (theme is not null && GlassAppearance.Themes.Contains(theme))
            {
                http.Response.Cookies.Append(opts.ThemeCookieName, theme, cookie);
            }

            if (accent is not null && GlassAppearance.Accents.Contains(accent))
            {
                http.Response.Cookies.Append(opts.AccentCookieName, accent, cookie);
            }

            var target = IsSafeLocalUrl(from) ? from! : "/";
            return Results.Redirect(target);
        });

        return endpoints;
    }

    private static bool IsSafeLocalUrl(string? url)
    {
        if (string.IsNullOrWhiteSpace(url)) return false;
        if (url[0] != '/') return false;
        if (url.Length > 1 && (url[1] == '/' || url[1] == '\\')) return false;
        return true;
    }
}
