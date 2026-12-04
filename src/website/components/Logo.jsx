import { Link } from 'react-router-dom';
import logoGradient from '../../assets/iqrahub-logo-gradient.png';
import logoGradientDark from '../../assets/iqrahub-logo-gradient-dark.png';
import symbolGradient from '../../assets/iqrahub-symbol-gradient.png';
import symbolWhite from '../../assets/iqrahub-symbol-white.png';

export default function Logo({ 
  size = 'default', 
  theme = 'light', // 'light' (navy text for light bg) or 'dark' (white text for deep navy bg)
  symbolOnly = false,
  linkTo = '/',
  className = ''
}) {
  // Size classes ensuring large, prominent visibility with preserved aspect ratio
  const sizeMap = {
    small: symbolOnly ? 'h-7 w-auto' : 'h-8 w-auto',
    default: symbolOnly ? 'h-9 w-auto' : 'h-10 sm:h-11 w-auto',
    nav: symbolOnly ? 'h-12 w-auto' : 'h-12 sm:h-14 w-auto',
    large: symbolOnly ? 'h-12 w-auto' : 'h-14 sm:h-16 w-auto',
    hero: symbolOnly ? 'h-16 w-auto' : 'h-16 sm:h-20 lg:h-24 w-auto',
  };

  const currentSizeClass = sizeMap[size] || sizeMap.default;

  // Select the appropriate official brand image based on theme and mode
  let srcImage;
  if (symbolOnly) {
    srcImage = theme === 'dark' ? symbolWhite : symbolGradient;
  } else {
    srcImage = theme === 'dark' ? logoGradientDark : logoGradient;
  }

  const imageElement = (
    <img
      src={srcImage}
      alt="IqraHub Madrasa Management & Student Progress Platform"
      className={`${currentSizeClass} object-contain transition-transform duration-200 group-hover:scale-[1.02] ${className}`}
      draggable="false"
    />
  );

  if (linkTo) {
    return (
      <Link 
        to={linkTo} 
        className="inline-flex items-center group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] rounded-md"
        aria-label="IqraHub Home"
      >
        {imageElement}
      </Link>
    );
  }

  return imageElement;
}
