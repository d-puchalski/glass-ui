# GlassUI

A modular **Blazor / .NET Razor Class Library (RCL)** built on Bootstrap 6 (OKLCH tokens, container queries, `@layer`) featuring frosted-glass aesthetics, Light/Dark mode, **17 color accents**, and zero-dependency UI components designed for Blazor Static SSR.

---

## What's Included

- **Single bundled CSS (`glass-ui.bundle.css`)** combining Bootstrap 6 + all GlassUI modules, or modular source files (`tokens.css`, `themes.css`, `layout.css`, `surfaces.css`, `forms.css`, `components.css`).
- **Light / Dark mode** (`data-bs-theme="light|dark"`) + **17 color accents** (`navy`, `mono`, `blue`, `sky`, `azure`, `ocean`, `royal`, `purple`, `amethyst`, `pink`, `burgundy`, `orange`, `bronze`, `gold`, `green`, `emerald`, `teal`).
- **Native Blazor SSR support**: styled `<EditForm>`, `<InputText>`, `<InputDate>`, `<InputNumber>`, `<InputSelect>`, `<InputTextArea>`, `<InputCheckbox>` (`.glass-switch` & `.auth-check`), and `<ValidationMessage>`.
- **Reusable Razor components (`GlassUI.Components`)**:
  - `<GlassHead />` — includes `glass-ui.bundle.css` (or `glass-ui.css` when `IncludeBootstrap="false"`)
  - `<GlassScripts />` — zero-dependency progressive enhancement JS (`glass-ui.js`: custom date picker dropdown `.bdo-cal`, `<dialog>` close on submit, `<details class="pick">`, password reveal, drag & drop highlight)
  - `<GlassAppBar>` — floating frosted-glass navbar with pure-CSS responsive hamburger menu
  - `<GlassSettings />` — settings cog + modal dialog for switching theme, 17 accents, and optional language
  - `<GlassPickList>` / `<GlassChoice>` — custom dropdown with icons/flags (no heavy JS)
  - `<GlassField>` — consistent form field wrapper
  - `<GlassNotice>` — semantic flash/alert banners (`success`, `info`, `warning`, `error`)
  - `<GlassStepper>` — multi-step wizard progress bar
  - `<GlassIcon>` — 36 crisp inline SVG icons
- **Interactive Blazor SSR Showcase (`samples/GlassUI.Showcase`)**: run `dotnet run --project samples\GlassUI.Showcase` and open `http://localhost:5188`.

---

## Quick Start in a New Blazor Project

### Option A — Direct Project Reference (fastest locally)

```xml
<ItemGroup>
  <ProjectReference Include="C:\git\glass-ui\src\GlassUI\GlassUI.csproj" />
</ItemGroup>
```

### Option B — Local NuGet Package (`.nupkg`)

```powershell
dotnet pack src\GlassUI\GlassUI.csproj -c Release -o C:\git\local-nuget
dotnet add package GlassUI --source C:\git\local-nuget
```

---

## Setup (4 Steps)

### 1. `Program.cs`

```csharp
using GlassUI;

builder.Services.AddGlassUI(options =>
{
    options.DefaultTheme = "light";
    options.DefaultAccent = "navy";
});

var app = builder.Build();

app.UseStaticFiles();
app.MapGlassUI(); // maps GET /glass-ui/settings (persists theme & accent in cookies)
```

### 2. `Components/_Imports.razor`

```razor
@using GlassUI.Components
@using GlassUI.Services
```

### 3. `Components/App.razor`

```razor
@inject GlassAppearance Appearance
<!DOCTYPE html>
<html lang="en" data-bs-theme="@Appearance.Theme" data-accent="@Appearance.Accent">
<head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <GlassHead />
    <HeadOutlet />
</head>
<body>
    <Routes />
    <script src="@Assets["_framework/blazor.web.js"]"></script>
    <GlassScripts />
</body>
</html>
```

### 4. `Components/Layout/MainLayout.razor`

```razor
@inherits LayoutComponentBase

<div class="app-canvas d-flex flex-column min-vh-100">
    <header class="app-header container">
        <a href="/" class="glass-brand fw-bold fs-4">MyApp<span style="color: var(--bs-primary-bg)">.</span></a>
    </header>
    <div class="app-bar-sticky sticky-top z-3">
        <div class="container">
            <GlassAppBar>
                <a href="/new" class="btn btn-solid theme-primary rounded-pill px-4 text-nowrap">New Item</a>
                <div class="app-bar-links d-flex flex-row flex-wrap align-items-center gap-1">
                    <a href="/" class="app-nav-link active">Home</a>
                    <a href="/pricing" class="app-nav-link">Pricing</a>
                </div>
            </GlassAppBar>
        </div>
        <div class="settings-corner">
            <GlassSettings />
        </div>
    </div>

    <main class="container flex-grow-1 py-6 md:py-8">
        @Body
    </main>
</div>
```

---

## Rebuilding `glass-ui.bundle.css`

After editing any modular CSS file under `src/GlassUI/wwwroot/css/`:

```powershell
.\scripts\build-css.ps1
```
