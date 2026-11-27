"use client";

import { ReactNode } from "react";
import classNames from "classnames";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { Fade } from "@/once-ui/components/Fade";
import { Flex } from "@/once-ui/components/Flex";
import { ThemeToggle } from "@/components/ThemeToggle";
import { profile } from "@/app/resources/portfolio";
import styles from "@/components/Header.module.scss";

export interface NavigationItem {
  href: string;
  label: string;
  icon: ReactNode;
}

interface HeaderProps {
  location: string;
  navigation: NavigationItem[];
}

export const Header = ({ location, navigation }: HeaderProps) => {
  const pathname = usePathname() ?? "";

  return (
    <>
      <Fade hide="s" fillWidth position="fixed" height="80" zIndex={9} />
      <Fade show="s" fillWidth position="fixed" bottom="0" to="top" height="80" zIndex={9} />
      <Flex fitHeight className={styles.position} as="header" zIndex={9} fillWidth padding="8" horizontal="center">
        <Flex className={styles.identity} paddingLeft="12" fillWidth vertical="center" textVariant="body-default-s">
          <Link href="/" aria-label={`${profile.name}, home`}><strong>{profile.name}</strong><span>{location}</span></Link>
        </Flex>
        <nav className={styles.navigation} aria-label="Primary navigation">
          {navigation.map((item) => {
            const [route] = item.href.split("#");
            const selected = !item.href.includes("#") && (pathname === route || pathname.startsWith(`${route}/`));
            const linkClassName = classNames(styles.navLink, selected && styles.selected);
            const content = (
              <>
                <span className={styles.navIcon} aria-hidden="true">{item.icon}</span>
                <span className={styles.navLabel}>{item.label}</span>
              </>
            );

            return item.href.startsWith("mailto:") ? (
              <a key={item.href} href={item.href} aria-label={item.label} className={linkClassName}>{content}</a>
            ) : (
              <Link key={item.href} href={item.href} prefetch={false} aria-current={selected ? "page" : undefined} aria-label={item.label} className={linkClassName}>
                {content}
              </Link>
            );
          })}
        </nav>
        <Flex className={styles.theme} fillWidth horizontal="end" vertical="center"><ThemeToggle /></Flex>
      </Flex>
    </>
  );
};
