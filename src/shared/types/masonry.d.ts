interface MasonryOptions {
  itemSelector: string;
  columnWidth?: string | number;
  gutter?: number | string;
  horizontalOrder?: boolean;
  percentPosition?: boolean;
}

declare module 'masonry-layout' {
  class Masonry {
    constructor(element: HTMLElement | string, options: MasonryOptions);
    layout(): void;
    destroy(): void;
  }
  
  export default Masonry;
}