import type { 
  CSSProperties,
  ComponentPropsWithoutRef,
  PropsWithChildren 
} from "../types";

interface SvgProps extends ComponentPropsWithoutRef<"svg"> {
    w: number | string;
    h?: number | string;
    width?: string;
    height?: string;
}

export const Svg = ({
    w,
    h=w,
    children,
    ...restProps
}: PropsWithChildren<SvgProps>) => (
    <svg
      aria-hidden="true" 
      viewBox={`0 0 ${w} ${h}`}
      {...restProps} 
      preserveAspectRatio="none" 
      xmlns="http://www.w3.org/2000/svg"      
    >
      {children}
    </svg>
);


interface SvgArrowProps {
  className?: string
  style?: CSSProperties
}

export const SvgArrowDown = (props: SvgArrowProps) => (
  <Svg
    w={20}
    width="20px"
    height="20px"
    focusable="false"
    strokeWidth="2"
    strokeLinecap="round"
    {...props}
  >
    <path d="M 3,6 L 10,12.5 M 10,12.5 L 17,6" />
  </Svg>
)

export default Svg