'use client';
// Loads the toolbox in its own chunk (the brand marks are ~35 kB) so it doesn't add to the page's first-load JS.
// It is still rendered on the server, so the cards are in the HTML from the start.
import dynamic from 'next/dynamic';

const ToolboxLazy = dynamic(() => import('./ToolboxExperience'));
export default ToolboxLazy;
