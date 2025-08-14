import svgPaths from "../imports/svg-mlsh66p0m2";

interface LogoProps {
  size?: 'xs' | 'sm' | 'md' | 'lg';
  variant?: 'light' | 'dark';
  className?: string;
}

export function Logo({ size = 'md', variant = 'light', className = '' }: LogoProps) {
  const sizeClasses = {
    xs: 'w-6 h-6',
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-16 h-16'
  };

  const fillColor = variant === 'dark' ? '#ffffff' : '#000000';
  const redColor = '#d80027';

  return (
    <div className={`${sizeClasses[size]} ${className}`}>
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="xMidYMid meet"
        viewBox="0 0 1037 984"
      >
        <g id="Group">
          <path
            d={svgPaths.p1d5dea80}
            fill={fillColor}
            id="Vector"
          />
          <path
            d={svgPaths.p33b3ecf0}
            fill={fillColor}
            id="Vector_2"
          />
          <path
            d={svgPaths.p33f8c2c0}
            fill={redColor}
            id="Vector_3"
          />
          <path
            d={svgPaths.p1dbbe800}
            fill={fillColor}
            id="Vector_4"
          />
          <path
            d={svgPaths.p5bac200}
            fill={redColor}
            id="Vector_5"
          />
          <path
            d={svgPaths.pde4c00}
            fill={redColor}
            id="Vector_6"
          />
        </g>
      </svg>
    </div>
  );
}