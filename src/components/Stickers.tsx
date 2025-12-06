
const Sticker = ({ className, shape }: { className: string; shape: 'circle' | 'star' | 'triangle' }) => {
  const shapeClass = {
    circle: 'rounded-full',
    star: '[clip-path:polygon(50%_0%,_61%_35%,_98%_35%,_68%_57%,_79%_91%,_50%_70%,_21%_91%,_32%_57%,_2%_35%,_39%_35%)]',
    triangle: '[clip-path:polygon(50%_0%,_0%_100%,_100%_100%)]',
  }[shape];
  
  return <div className={`absolute border-4 border-black shadow-hard ${shapeClass} ${className} hidden md:block`} />;
};

export function Stickers() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none">
      <Sticker shape="circle" className="bg-primary w-24 h-24 top-[10%] left-[5%] opacity-80" />
      <Sticker shape="star" className="bg-secondary w-32 h-32 top-[20%] right-[10%] rotate-[15deg] opacity-80" />
      <Sticker shape="triangle" className="bg-muted w-20 h-20 bottom-[15%] left-[20%] rotate-[-25deg] opacity-80" />
      <Sticker shape="star" className="bg-primary w-16 h-16 bottom-[25%] right-[5%] rotate-[35deg] opacity-80" />
      <Sticker shape="circle" className="bg-muted w-28 h-28 top-[60%] left-[8%] opacity-80" />
      <Sticker shape="triangle" className="bg-secondary w-24 h-24 top-[75%] right-[12%] rotate-[180deg] opacity-80" />
    </div>
  );
}
