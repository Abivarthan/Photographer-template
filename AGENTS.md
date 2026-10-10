<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep photographer identity, projects, services, packages, testimonials and contact destinations in the shared portfolio data module so this standalone template can be rebranded without changing its presentation.
- Keep all visual roles in the global CSS design system, including the material palette read by the 3D scene, so the editorial identity stays consistent.
- Lazy-load the React Three Fiber installation behind a client-only boundary while server-rendering the full portfolio; static layered photographs remain visible until WebGL is ready or when motion is reduced.
- Use an accessible fullscreen project dialog and in-page smooth navigation for this continuous cinematic storytelling experience; no external API or backend is required.
