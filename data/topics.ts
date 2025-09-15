export type SubTopic = {
  id: string;
  title: string;
  theory: string;
  code: string;
  result: string;
};

export type Topic = {
  id: string;
  title: string;
  subTopics: SubTopic[];
};

export const topics: Topic[] = [
  {
    id: "features",
    title: "Next.js Features",
    subTopics: [
      { id: "pages", title: "Next.js - Pages", theory: "Pages are React components in the app directory. Each page file becomes a route. ", code: `export default function Page() {\n  return <h1>Hello from a Page</h1>\n}`, result: "Hello from a Page" },
      { id: "data-fetching", title: "Next.js - Data Fetching", theory: "Next.js supports server-side rendering (SSR), static generation (SSG), and client-side fetching.", code: `// Example getServerSideProps-like server fetch\nexport async function getServerProps() {\n  return { props: { msg: 'Hello SSR' } };\n}\nexport default function Page({ msg }: { msg: string }) {\n  return <h1>{msg}</h1>;\n}`, result: "Hello SSR" },
      { id: "isr", title: "Next.js - ISR", theory: "Incremental Static Regeneration allows updating static pages after build using revalidation.", code: `// Static props with revalidate example\nexport async function getStaticProps() {\n  return { props: { time: new Date().toISOString() }, revalidate: 10 };\n}\nexport default function Page({ time }: { time: string }) {\n  return <p>Time: {time}</p>;\n}`, result: "Static page regenerates (revalidate = 10s)" },
      { id: "static-file-serving", title: "Next.js - Static File Serving", theory: "Files placed in /public are served at the root - e.g. /logo.png", code: `<img src="/logo.png" alt="Logo" width={200} />`, result: "Displays the image from /public/logo.png" },
      { id: "pre-rendering", title: "Next.js - Pre-Rendering", theory: "Pages are pre-rendered either at build-time (SSG) or per request (SSR). Improves SEO.", code: `export default function Page(){ return <h1>Pre-rendered Page</h1> }`, result: "Pre-rendered page content" },
      { id: "partial-pre-rendering", title: "Next.js - Partial Pre Rendering", theory: "Mix static and dynamic regions, e.g., streaming, or client components for dynamic parts.", code: `// Example: static parent + client child\n\"use client\";\nexport default function DynamicPart(){ return <span>client-updated</span> }`, result: "Some parts static, some dynamic" },
      { id: "server-side-rendering", title: "Next.js - Server Side Rendering", theory: "SSR renders pages on every request on the server.", code: `export async function getServerSideProps(){ return { props: { now: new Date().toISOString() } } }\nexport default function Page({ now }: { now: string }){ return <p>{now}</p> }`, result: "Rendered with latest server time" },
      { id: "client-side-rendering", title: "Next.js - Client Side Rendering", theory: "CSR fetches data in the browser using effects (useEffect) and renders after JS loads.", code: `\"use client\";\nimport { useEffect, useState } from 'react';\nexport default function Page(){ const [msg, setMsg] = useState('Loading...'); useEffect(()=>{ setMsg('Hello from CSR') },[]); return <h1>{msg}</h1>; }`, result: "Renders after client JS runs" }
    ]
  },

  {
    id: "routing",
    title: "Next.js Routing",
    subTopics: [
      { id: "routing-basics", title: "Next.js - Routing", theory: "Next.js uses file-based routing. Files inside app/ map to routes.", code: `// app/about/page.tsx\nexport default function About(){ return <h1>About</h1> }`, result: "About Page" },
      { id: "nested-routing", title: "Next.js - Nested Routing", theory: "Nested folders create nested routes (eg /dashboard/settings).", code: `// app/dashboard/settings/page.tsx\nexport default function Settings(){ return <h1>Dashboard → Settings</h1> }`, result: "Dashboard → Settings" },
      { id: "dynamic-routing", title: "Next.js - Dynamic Routing", theory: "Use [param] in filenames to capture dynamic segments.", code: `// app/blog/[id]/page.tsx\nexport default function Blog({ params }: { params: { id: string } }){ return <h1>Blog ID: {params.id}</h1> }`, result: "Visiting /blog/5 shows Blog ID: 5" },
      { id: "parallel-routing", title: "Next.js - Parallel Routing", theory: "Parallel routes can render multiple UI slots at once using segment groups.", code: `// Example concept — slot components`, result: "Parallel UI regions rendered" },
      { id: "imperative-routing", title: "Next.js - Imperative Routing", theory: "Use the navigation router (next/navigation) to programmatically navigate.", code: `\"use client\"\nimport { useRouter } from 'next/navigation';\nexport default function Page(){ const router = useRouter(); return <button onClick={()=>router.push('/about')}>Go About</button> }`, result: "Click navigates to /about" },
      { id: "shallow-routing", title: "Next.js - Shallow Routing", theory: "Shallow routing updates the URL without running full data fetching again.", code: `\"use client\"\nimport { useRouter } from 'next/router';\nexport default function Page(){ const router = useRouter(); return <button onClick={()=>router.push('/?page=2', undefined, { shallow: true })}>Page 2</button> }`, result: "URL updated without full refetch (client-side)" },
      { id: "intercepting-routes", title: "Next.js - Intercepting Routes", theory: "Intercepting routes let you override navigation (e.g. modals), using special folder names.", code: `// conceptual example: app/(modal)/login/page.tsx`, result: "Intercepted navigation example" },
      { id: "redirecting-routes", title: "Next.js - Redirecting Routes", theory: "You can redirect on the server using redirect() or in next.config.js.", code: `import { redirect } from 'next/navigation';\nexport default function Page(){ redirect('/new-path'); }`, result: "User is redirected to /new-path" },
      { id: "navigation-linking", title: "Next.js - Navigation and Linking", theory: "Use <Link> from next/link for client-side navigation.", code: `import Link from 'next/link';\nexport default function Page(){ return <Link href='/about'>About</Link> }`, result: "Link navigates client-side" }
    ]
  },

  {
    id: "configuration",
    title: "Next.js Configuration",
    subTopics: [
      { id: "typescript", title: "Next.js - TypeScript", theory: "Next.js supports TypeScript out of the box — add tsconfig.json and .ts/.tsx files.", code: `// tsconfig.json generated by Next`, result: "TypeScript enabled" },
      { id: "env", title: "Next.js - Environment Variables", theory: "Store env vars in .env.local; prefix with NEXT_PUBLIC_ for client access.", code: `NEXT_PUBLIC_API_URL=http://localhost:3000`, result: "Env var available on client as process.env.NEXT_PUBLIC_API_URL" },
      { id: "file-conventions", title: "Next.js - File Conventions", theory: "Use layout.tsx, page.tsx, loading.tsx, and error.tsx for special behaviors.", code: `// app/layout.tsx`, result: "Layout applied to routes" },
      { id: "eslint", title: "Next.js - ESLint", theory: "Next provides a recommended ESLint config — run `npm run lint`.", code: `npm run lint`, result: "Linting output" }
    ]
  },

  {
    id: "api-backend",
    title: "Next.js API & Backend",
    subTopics: [
      { id: "api-routes", title: "Next.js - API Routes", theory: "Create API endpoints in the pages/api or app/api folders.", code: `// pages/api/hello.ts\nimport type { NextApiRequest, NextApiResponse } from 'next';\nexport default function handler(req: NextApiRequest, res: NextApiResponse){ res.status(200).json({ message: 'Hello API' }); }`, result: `{"message":"Hello API"}` },
      { id: "dynamic-api-routes", title: "Next.js - Dynamic API Routes", theory: "Use [id] filenames inside api to make dynamic endpoints.", code: `// pages/api/[id].ts\nexport default function handler(req:any,res:any){ res.status(200).json({ id: req.query.id }) }`, result: "Returns the id param" },
      { id: "route-handlers", title: "Next.js - Route Handlers", theory: "App Router route handlers live in app/api/.../route.ts", code: `// app/api/hello/route.ts\nimport { NextResponse } from 'next/server';\nexport function GET(){ return NextResponse.json({ hello: 'world' }) }`, result: `{"hello":"world"}` },
      { id: "api-middlewares", title: "Next.js - API MiddleWares", theory: "Middleware runs before routes using middleware.ts at project root.", code: `// File: middlewares/authMiddleware.js

export default function authMiddleware(handler) {
    return (req, res) => {
      const headerApiKey = req.headers.apikey;
      const queryApiKey = req.query.apiKey;

      // Check if API key is present in header or query
      if ( (!headerApiKey && !queryApiKey) || 
             (headerApiKey !== process.env.API_KEY && 
             queryApiKey !== process.env.API_KEY) ) {
        return res.status(401).json({ message: 'Unauthorized' });
      }
      return handler(req, res);
    };
} \n // File: pages/api/hello.js

import authMiddleware from '../../middlewares/authMiddleware';

export default authMiddleware(function handler(req, res) {
    res.status(200).json({ message: 'Hello, Next.js API!' });
});`, result: "{ message: 'Unauthorized' }\n { message: 'Hello, Next.js API!' }" },
      { id: "response-helpers", title: "Next.js - Response Helpers", theory: "Use NextResponse to control headers and send JSON from route handlers.", code: `// /page/api/action.ts

export default function handler(req, res) {
    const { method } = req;

    if (method === "GET") {
        res.status(200).json({ message: "GET request received." });
    } else if (method === "POST") {
        res.status(201).send("POST request received.");
    } else {
        res.status(405).end(); // Method Not Allowed
    }
}`, result: `{ message: "GET request received." }` }
    ]
  },

  {
    id: "api-reference",
    title: "Next.js API Reference",
    subTopics: [
      { id: "cli-commands", title: "Next.js - CLI Commands", theory: "Common commands: next dev, next build, next start.", code: `npm run dev`, result: "Starts development server" },
      { id: "functions", title: "Next.js - Functions", theory: "Helpers such as cookies(), headers(), cache(), revalidatePath().", code: `// Example: cookies().get('token')`, result: "Read cookie value" },
      { id: "directives", title: "Next.js - Directives", theory: "Directives like 'use client' declare client components.", code: `"use client"`, result: "Runs component on client" },
      { id: "components", title: "Next.js - Components", theory: "Built-in components like Image, Link, Script, Head.", code: `<Link href="/">Home</Link>`, result: "Client navigation" },
      { id: "image-component", title: "Next.js - Image Component", theory: "Next Image optimizes images automatically.", code: `import Image from 'next/image';\nexport default function Page(){ return <Image src='/logo.png' alt='logo' width={200} height={200}/> }`, result: "Optimized image" },
      { id: "font-component", title: "Next.js - Font Component", theory: "Use next/font to load fonts (no layout shift).", code: `import { Inter } from 'next/font/google';\nconst inter = Inter({ subsets:['latin'] });`, result: "Font loaded" },
      { id: "head-component", title: "Next.js - Head Component", theory: "Set head tags in pages/layout or using metadata export.", code: `export const metadata = { title: 'My App' }`, result: "Page title set" },
      { id: "form-component", title: "Next.js - Form Component", theory: "Forms can use server actions to handle submission without API routes.", code: `<form action={handleAction}>...</form>`, result: "Form handled on server" },
      { id: "link-component", title: "Next.js - Link Component", theory: "Link enables client navigation without full page reload.", code: `<Link href='/about'>About</Link>`, result: "Navigate to About" },
      { id: "script-component", title: "Next.js - Script Component", theory: "Script component controls loading strategy for third-party scripts.", code: `<Script src='https://example.com/analytics.js' strategy='afterInteractive'/>`, result: "Script loaded efficiently" }
    ]
  },

  {
    id: "styling-seo",
    title: "Next.js Styling & SEO",
    subTopics: [
      { id: "css-support", title: "Next.js - CSS Support", theory: "Import CSS and CSS Modules directly into components.", code: `import styles from './page.module.css'`, result: "Scoped styles applied" },
      { id: "global-css-support", title: "Next.js - Global CSS Support", theory: "Global styles should be imported once in layout (globals.css).", code: `import './globals.css'`, result: "Global styles applied" },
      { id: "meta-data", title: "Next.js - Meta Data", theory: "Use metadata export in layout or page to set SEO tags.", code: `export const metadata = { title: 'My Page' }`, result: "Metadata applied" }
    ]
  },

  {
    id: "advanced",
    title: "Next.js Advanced Topics",
    subTopics: [
      { id: "error-handling", title: "Next.js - Error Handling", theory: "Use error.tsx to catch errors inside a route." , code: `// app/error.tsx\nexport default function Error(){ return <h1>Something went wrong</h1> }`, result: "Error page shown" },
      { id: "server-actions", title: "Next.js - Server Actions", theory: "Server actions let you run server code from client forms using 'use server'.", code: `\"use server\";\nexport async function action(formData: FormData){ /* server work */ }`, result: "Server action executed" },
      { id: "fast-refresh", title: "Next.js - Fast Refresh", theory: "During dev, changes hot-reload while preserving component state.", code: `npm run dev`, result: "Instant updates in dev" },
      { id: "internationalization", title: "Next.js - Internationalization", theory: "Built-in i18n routing via next.config.js", code: `i18n: { locales:['en','fr'], defaultLocale:'en' }`, result: "i18n routes enabled" },
      { id: "authentication", title: "Next.js - Authentication", theory: "Commonly implemented with libraries like NextAuth or custom sessions.", code: `// next-auth setup example`, result: "User authenticated" },
      { id: "session-management", title: "Next.js - Session Management", theory: "Manage session with cookies or tokens; use server to verify.", code: `// server reads cookie: req.cookies.get('token')`, result: "Session retrieved" },
      { id: "authorization", title: "Next.js - Authorization", theory: "Check user roles and block routes when unauthorized.", code: `if(!user || user.role !== 'admin') redirect('/login')`, result: "Protected route" },
      { id: "caching", title: "Next.js - Caching", theory: "Use cache strategies and revalidate to improve perf.", code: `fetch(url, { next: { revalidate: 60 }})`, result: "Cached fetch for 60s" },
      { id: "data-caching", title: "Next.js - Data Caching", theory: "Use revalidateTag and cache helpers to control data cache.", code: `revalidateTag('posts')`, result: "Tag-based cache invalidation" },
      { id: "router-caching", title: "Next.js - Router Caching", theory: "Router can keep cached pages in memory during navigation.", code: `router.refresh()`, result: "Router refresh triggers update" },
      { id: "full-route-caching", title: "Next.js - Full Route Caching", theory: "Cache entire route output using route-level revalidate options.", code: `fetch(..., { next:{ revalidate: 60 }})`, result: "Route cached for 60s" },
      { id: "request-memoization", title: "Next.js - Request Memoization", theory: "Avoid duplicate requests with memoization and cache()", code: `// using cache wrapper\nimport { cache } from 'react';`, result: "Requests memoized" }
    ]
  }
];
