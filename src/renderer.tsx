import { jsxRenderer } from 'hono/jsx-renderer'

export const renderer = jsxRenderer(({ children, title, description }) => {
  return (
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>{title || 'Pawlk – Find Trusted Dog Walkers Near You'}</title>
        <meta name="description" content={description || 'Find trusted, vetted dog walkers near you. Book dog walking, pet sitting, boarding and more.'} />
        <script src="https://cdn.tailwindcss.com"></script>
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
        <link href="/static/style.css" rel="stylesheet" />
        <script dangerouslySetInnerHTML={{__html: `
          tailwind.config = {
            theme: {
              extend: {
                colors: {
                  primary: { 50:'#fff7ed', 100:'#ffedd5', 200:'#fed7aa', 300:'#fdba74', 400:'#fb923c', 500:'#f97316', 600:'#ea580c', 700:'#c2410c', 800:'#9a3412', 900:'#7c2d12' },
                  paw: { light:'#FFF3E0', DEFAULT:'#FF6B35', dark:'#E55B25' }
                },
                fontFamily: { sans: ['Inter', 'sans-serif'] }
              }
            }
          }
        `}} />
      </head>
      <body class="font-sans bg-gray-50 text-gray-800">{children}</body>
    </html>
  )
})
