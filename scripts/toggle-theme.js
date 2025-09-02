// Simple script to toggle theme for testing
// Run this in browser console to test dark mode

function toggleTheme() {
  const html = document.documentElement;
  const currentTheme = html.classList.contains('dark') ? 'dark' : 'light';
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  
  html.classList.remove('light', 'dark');
  html.classList.add(newTheme);
  
  localStorage.setItem('v-hell-theme', newTheme);
  
  console.log(`Theme switched to: ${newTheme}`);
  return newTheme;
}

// Auto-run if in browser
if (typeof window !== 'undefined') {
  console.log('V-Hell Theme Toggle loaded!');
  console.log('Run toggleTheme() to switch between light and dark modes');
  window.toggleTheme = toggleTheme;
}
