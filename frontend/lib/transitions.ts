export type TransitionType = 
  | 'fallback' 
  | 'home' 
  | 'destinations' 
  | 'venues' 
  | 'styles' 
  | 'vendors' 
  | 'services' 
  | 'about';

export const getTransitionForRoute = (pathname: string): TransitionType => {
  if (pathname === '/') return 'home';
  if (pathname.startsWith('/destinations')) return 'destinations';
  if (pathname.startsWith('/venues')) return 'venues';
  if (pathname.startsWith('/wedding-styles')) return 'styles';
  if (pathname.startsWith('/vendors')) return 'vendors';
  if (pathname.startsWith('/services')) return 'services';
  if (pathname.startsWith('/about')) return 'about';
  
  return 'fallback';
};
