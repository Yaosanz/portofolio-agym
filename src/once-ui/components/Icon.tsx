import classNames from "classnames";
import React, { forwardRef, ReactNode } from "react";
import { IconType } from "react-icons";

import { iconLibrary } from "../icons";
import { ColorScheme, ColorWeight } from "../types";
import { Flex } from "./Flex";
import styles from "./Icon.module.scss";

interface IconProps extends React.ComponentProps<typeof Flex> {
  name: string;
  onBackground?: `${ColorScheme}-${ColorWeight}`;
  onSolid?: `${ColorScheme}-${ColorWeight}`;
  size?: "xs" | "s" | "m" | "l" | "xl";
  decorative?: boolean;
  tooltip?: ReactNode;
  tooltipPosition?: "top" | "bottom" | "left" | "right";
}

const Icon = forwardRef<HTMLDivElement, IconProps>(
  (
    {
      name,
      onBackground,
      onSolid,
      size = "m",
      decorative = true,
      tooltip,
      tooltipPosition: _tooltipPosition,
      ...rest
    },
    ref,
  ) => {
    const IconComponent: IconType | undefined = iconLibrary[name];

    if (!IconComponent) return null;

    let colorClass = "color-inherit";
    if (onBackground) {
      const [scheme, weight] = onBackground.split("-") as [ColorScheme, ColorWeight];
      colorClass = `${scheme}-on-background-${weight}`;
    } else if (onSolid) {
      const [scheme, weight] = onSolid.split("-") as [ColorScheme, ColorWeight];
      colorClass = `${scheme}-on-solid-${weight}`;
    }

    return (
      <Flex
        inline
        fit
        position="relative"
        as="div"
        ref={ref}
        className={classNames(colorClass, styles.icon, styles[size])}
        role={decorative ? "presentation" : undefined}
        aria-hidden={decorative ? "true" : undefined}
        aria-label={decorative ? undefined : name}
        title={typeof tooltip === "string" ? tooltip : undefined}
        {...rest}
      >
        <IconComponent />
      </Flex>
    );
  },
);

Icon.displayName = "Icon";

export { Icon };
