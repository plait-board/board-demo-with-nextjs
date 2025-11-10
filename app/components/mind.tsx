"use client";
import { Board, BoardChangeData, Wrapper } from "@plait-board/react-board";
import {
  PlaitBoard,
  PlaitBoardOptions,
  PlaitElement,
  PlaitPlugin,
  PlaitTheme,
  Selection,
  ThemeColorMode,
  Viewport,
} from "@plait/core";
import React, { useEffect, useState } from "react";
import { MindThemeColors, withMind } from "@plait/mind";
import { withDraw } from "@plait/draw";
import { withGroup } from "@plait/common";

export type MindProps = {
  value: PlaitElement[];
  viewport?: Viewport;
  theme?: PlaitTheme;
  onChange?: (value: BoardChangeData) => void;
  onSelectionChange?: (selection: Selection | null) => void;
  onValueChange?: (value: PlaitElement[]) => void;
  onViewportChange?: (value: Viewport) => void;
  onThemeChange?: (value: ThemeColorMode) => void;
  afterInit?: (board: PlaitBoard) => void;
} & React.HTMLAttributes<HTMLDivElement>;

export const Mind: React.FC<MindProps> = ({
  value,
  viewport,
  theme,
  onChange,
  onSelectionChange,
  onViewportChange,
  onThemeChange,
  onValueChange,
  afterInit,
}) => {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return null;
  }

  const options: PlaitBoardOptions = {
    readonly: false,
    hideScrollbar: false,
    disabledScrollOnNonFocus: false,
    themeColors: MindThemeColors,
  };
  const plugins: PlaitPlugin[] = [withDraw, withGroup, withMind];
  return (
    <Wrapper
      value={value}
      viewport={viewport}
      theme={theme}
      options={options}
      plugins={plugins}
      onChange={(data: BoardChangeData) => {
        onChange && onChange(data);
      }}
      onSelectionChange={onSelectionChange}
      onViewportChange={onViewportChange}
      onThemeChange={onThemeChange}
      onValueChange={onValueChange}
    >
      <Board afterInit={afterInit}></Board>
    </Wrapper>
  );
};
