# GlassUI

A modular **Blazor / .NET Razor Class Library (RCL)** built on Bootstrap 6 (OKLCH tokens, container queries, `@layer`) featuring frosted-glass aesthetics, Light/Dark mode, **17 color accents**, and zero-dependency UI components designed for Blazor Static SSR.

---

## What's Included

- **Single bundled CSS (`glass-ui.bundle.css`)** combining Bootstrap 6 + all GlassUI modules, or modular source files (`tokens.css`, `themes.css`, `layout.css`, `surfaces.css`, `forms.css`, `components.css`).
- **Light / Dim (accent-tinted dark) / Dark mode** (`data-bs-theme="light|dim|dark"`) + **17 color accents** (`navy`, `mono`, `blue`, `sky`, `azure`, `ocean`, `royal`, `purple`, `amethyst`, `pink`, `burgundy`, `orange`, `bronze`, `gold`, `green`, `emerald`, `teal`).
- **Native GlassUI Razor components (`GlassUI.Components`)** — use components directly without raw HTML/CSS wrapper markup:
  - **Layout & Chrome**: `<GlassHead />`, `<GlassScripts />`, `<GlassAppBar>`, `<GlassNavMenu>`, `<GlassSidebar>`, `<GlassSettings />`, `<GlassCard>`, `<GlassStepper>`, `<GlassBreadcrumb>`, `<GlassTabs>`, `<GlassDivider>`, `<GlassPager>`, `<GlassMap>`, `<GlassIcon>`
  - **Feedback & Overlays**: `<GlassNotice>`, `<GlassToast>`, `<GlassDialog>`, `<GlassDrawer>`, `<GlassConfirm>`, `<GlassTooltip>`, `<GlassBadge>`, `<GlassAvatar>`, `<GlassKpiCard>`, `<GlassProgress>`, `<GlassSkeleton>`, `<GlassEmptyState>`, `<GlassFaqItem>`, `<GlassAccordionItem>`
  - **Data & Media**: `<GlassTable>`, `<GlassChart>` (`bar`, `line`, `donut`), `<GlassTimeline>`, `<GlassEventList>`, `<GlassTree>`, `<GlassCarousel>`, `<GlassLightbox>`
  - **Actions**: `<GlassButton>` (`primary`, `outline`, `danger-line`, `danger-solid`, `wizard`, `skip`, `how`, `slot`)
  - **Forms (SSR & `EditForm` validation)**: `<GlassField>`, `<GlassDateField>`, `<GlassTextField>`, `<GlassNumberField>`, `<GlassSelect>`, `<GlassTextArea>`, `<GlassPasswordField>`, `<GlassCheckbox>` (`Switch="true"` for `.glass-switch`), `<GlassValidationSummary>`, `<GlassSearchField>`, `<GlassAutocomplete>`, `<GlassSlider>`, `<GlassColorPicker>`, `<GlassPickList>`, `<GlassTiles>`, `<GlassSegments>`, `<GlassChips>`, `<GlassRating>`, `<GlassUpload>`, `<GlassFilePick>`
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

---

## License

**Commercial License — 999 CHF.**
See [LICENSE](LICENSE) for full terms and restrictions. Use in production requires a paid license.
