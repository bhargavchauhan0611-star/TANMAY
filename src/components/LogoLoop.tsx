import { memo, type CSSProperties } from 'react';
import './LogoLoop.css';

export interface LogoItem {
  src: string;
  alt?: string;
  title?: string;
}

interface LogoLoopProps {
  logos: LogoItem[];
  speed?: number;
  direction?: 'left' | 'right';
  width?: number | string;
  logoHeight?: number;
  gap?: number;
  pauseOnHover?: boolean;
  scaleOnHover?: boolean;
  ariaLabel?: string;
  className?: string;
  style?: CSSProperties;
}

export const LogoLoop = memo(
  ({
    logos,
    width = '100%',
    logoHeight = 68,
    gap = 48,
    pauseOnHover = true,
    scaleOnHover = true,
    ariaLabel = 'Partner logos',
    className,
    style,
  }: LogoLoopProps) => {
    const containerStyle = {
      width: typeof width === 'number' ? `${width}px` : width,
      '--logoloop-gap': `${gap}px`,
      '--logoloop-logoHeight': `${logoHeight}px`,
      ...style,
    } as CSSProperties;

    return (
      <div
        className={`logoloop ${pauseOnHover ? 'logoloop--pause-hover' : ''} ${scaleOnHover ? 'logoloop--scale-hover' : ''} ${className ?? ''}`}
        style={containerStyle}
        role="region"
        aria-label={ariaLabel}
      >
        <div className="logoloop__track">
          {[0, 1].map((copy) => (
            <ul className="logoloop__list" key={copy} role="list" aria-hidden={copy === 1 || undefined}>
              {logos.map((item, idx) => (
                <li className="logoloop__item" key={`${copy}-${idx}`} role="listitem">
                  <div className="logoloop__content">
                    <img src={item.src} alt={item.alt ?? item.title ?? ''} loading="eager" draggable={false} />
                  </div>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    );
  }
);

LogoLoop.displayName = 'LogoLoop';
export default LogoLoop;
