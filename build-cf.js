const { execSync } = require('child_process');

const vars = {
  NEXT_PUBLIC_SUPABASE_URL: 'https://qrzmwqpvltwtvdnrlwin.supabase.co',
  NEXT_PUBLIC_SUPABASE_ANON_KEY: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFyem13cXB2bHR3dHZkbnJsd2luIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg3MzExMDYsImV4cCI6MjA5NDMwNzEwNn0.eEL4a-ntGUi5RTzLdVJWuzr-KHfNqXL_pF77X31S2-c',
  NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME: 'dmggcdp3u',
  NEXT_PUBLIC_WHATSAPP_ADMIN: '59167048182',
  SUPABASE_SERVICE_ROLE_KEY: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFyem13cXB2bHR3dHZkbnJsd2luIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3ODczMTEwNiwiZXhwIjoyMDk0MzA3MTA2fQ.gXNagcw0Lgc9U1hnFjOtELXyI7w5Sz1YoFqUG--kRkw'
};

const env = { ...process.env, ...vars };

console.log('Building for Cloudflare Workers...');
execSync('npx opennextjs-cloudflare build', { stdio: 'inherit', env, shell: true });