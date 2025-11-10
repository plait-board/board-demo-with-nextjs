'use client'
import FullScreenPanel from "../components/FullScreenPanel";
import { useState } from 'react';
import { PlaitElement, PlaitTheme, Viewport } from '@plait/core';

const LOCAL_DATA_KEY = 'only-mind-local-data';
import './../../node_modules/@plait/mind/styles/styles.scss';
import './../../node_modules/@plait-board/react-board/index.css';
import './../../node_modules/@plait-board/react-text/index.css';
import { initializeData } from "./initialize-data";
import { Mind } from "../components/mind";

export default function FullscreenPage() {
  const [value, setValue] = useState<{
    children: PlaitElement[];
    viewport?: Viewport;
    theme?: PlaitTheme;
  }>(() => {
    return { children: initializeData };
  });
  return (
    <FullScreenPanel>
      <Mind
        value={value.children}
        viewport={value.viewport}
        theme={value.theme}
        onChange={(value) => {
          localStorage.setItem(LOCAL_DATA_KEY, JSON.stringify(value));
        }}
        afterInit={(board) => {
          console.log("board initialized");
        }}
      ></Mind>
    </FullScreenPanel>
  );
}
