/**
 * Helper function to map technology names to their official SVG logo URLs.
 * Uses Devicon and Simple Icons CDNs for high-quality, lightweight rendering.
 */
export const getTechIcon = (name: string): string => {
  const normName = name.toLowerCase().trim();
  switch (normName) {
    case 'javascript':
    case 'js':
      return 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg';
    case 'typescript':
    case 'ts':
      return 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg';
    case 'php':
      return 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg';
    case 'java':
      return 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg';
    case 'python':
      return 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg';
    case 'c#':
    case 'csharp':
      return 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/csharp/csharp-original.svg';
    case 'sql':
    case 'mysql':
      return 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg';
    case 'postgresql':
      return 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg';
    case 'nosql':
    case 'mongodb':
      return 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg';
    case 'sqlite':
      return 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/sqlite/sqlite-original.svg';
    case 'firebase':
      return 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-original.svg';
    case 'sql server':
    case 'microsoft sql server':
      return 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/microsoftsqlserver/microsoftsqlserver-original.svg';
    case 'oracle':
    case 'oracle database':
      return 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/oracle/oracle-original.svg';
    case 'react':
    case 'react native':
      return 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg';
    case 'next.js':
    case 'nextjs':
    case 'next':
      return 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg';
    case 'laravel':
      return 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/laravel/laravel-original.svg';
    case 'django':
      return 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/django/django-plain.svg';
    case 'visual .net':
    case '.net':
    case 'dotnet':
      return 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dot-net/dot-net-original.svg';
    case 'tailwind css':
    case 'tailwind':
      return 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg';
    case 'git':
    case 'git/github':
    case 'github':
      return 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg';
    case 'html5':
    case 'html':
      return 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg';
    case 'css3':
    case 'css':
      return 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg';
    case 'docker':
      return 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg';
    case 'jira':
    case 'jira api':
      return 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/jira/jira-original.svg';
    case 'n8n':
      return 'https://cdn.simpleicons.org/n8n/red';
    case 'openai':
    case 'ia':
    case 'agentes ia':
      return 'https://cdn.simpleicons.org/openai';
    case 'strapi':
      return '/Strapi.png';
    case 'capacitor':
      return 'https://cdn.simpleicons.org/capacitor';
    case 'vite':
      return 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vite/vite-original.svg';
    case 'mui':
      return 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/materialui/materialui-original.svg';
    default:
      return '';
  }
};
