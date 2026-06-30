export default function About() {
  return (
    <section className="section about">
      <h2>About This Project</h2>
      <p>
        CapstoneShop is a demo e-commerce product catalog built to
        demonstrate a full-stack-ready, production-grade frontend
        architecture: modular components, client-side routing, global
        state via Context, code-splitting, and an optimized production
        build ready for static hosting on Vercel, Netlify, or Render.
      </p>
      <h3>Tech Stack</h3>
      <ul>
        <li>React 18 + Vite (fast dev server, optimized production bundling)</li>
        <li>React Router v6 (client-side routing, lazy-loaded routes)</li>
        <li>React Context + useReducer (cart state management)</li>
        <li>localStorage persistence for the cart</li>
        <li>Plain CSS with custom properties (no runtime CSS-in-JS overhead)</li>
      </ul>
    </section>
  );
}
