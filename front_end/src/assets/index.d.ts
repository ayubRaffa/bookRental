/* eslint-disable @typescript-eslint/no-unsafe-member-access */
declare module '*.svg' {
  import React = require('react');

  const ReactComponent: React.FC<React.SVGProps<SVGSVGElement>>;
  export default function () { this.ReactComponent = ReactComponent }
}



declare module '*.png' {
  const content: string;
  export default content;
}
declare module '*.jpg' {
  const content: string;
  export default content;
}

// declare module '*.json' {
//   const content: string;
//   export default content;
// }
declare module '*.mp4' {
  const content: string;
  export default content;
}
