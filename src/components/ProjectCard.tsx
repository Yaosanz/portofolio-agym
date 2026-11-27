import { AvatarGroup } from "@/once-ui/components/AvatarGroup";
import { Column } from "@/once-ui/components/Column";
import { Flex } from "@/once-ui/components/Flex";
import { Heading } from "@/once-ui/components/Heading";
import { SmartLink } from "@/once-ui/components/SmartLink";
import { Text } from "@/once-ui/components/Text";
import { SmartImage } from "@/once-ui/components/SmartImage";
import { TechBadge } from "@/components/TechBadge";
import styles from "./ProjectCard.module.scss";

interface ProjectCardProps {
  href: string;
  priority?: boolean;
  images: string[];
  title: string;
  content: string;
  description: string;
  avatars: { src: string }[];
  link: string;
  tags?: string[];
  category?: string;
  role?: string;
  evidence?: string;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  href,
  images = [],
  title,
  content,
  description,
  avatars,
  link,
  priority = false,
  tags = [],
  category,
  role,
  evidence,
}) => {
  return (
    <Column className={styles.card} fillWidth gap="m">
      {images[0] && <SmartImage className={styles.image} priority={priority} unoptimized aspectRatio="21 / 9" objectFit="contain" radius="m" sizes="(max-width: 960px) calc(100vw - 4rem), 960px" src={images[0]} alt={title} />}
      <Flex
        mobileDirection="column"
        fillWidth
        paddingX="s"
        paddingTop="12"
        paddingBottom="24"
        gap="l"
      >
        {title && (
          <Flex flex={5}>
            <Heading as="h2" wrap="balance" variant="heading-strong-xl">
              {title}
            </Heading>
          </Flex>
        )}
        {(avatars?.length > 0 || description?.trim() || content?.trim()) && (
          <Column flex={7} gap="16">
            <div className={styles.context}>
              {category && <Text as="span" variant="label-default-s" onBackground="brand-medium">{category}</Text>}
              {role && <Text as="span" variant="label-default-s" onBackground="neutral-strong">Role: {role}</Text>}
            </div>
            {avatars?.length > 0 && <AvatarGroup avatars={avatars} size="m" reverse />}
            {tags.length > 0 && <div className={styles.tags}>{tags.slice(0, 5).map((tag) => <TechBadge compact name={tag} key={tag} />)}</div>}
            {description?.trim() && (
              <Text wrap="balance" variant="body-default-s" onBackground="neutral-weak">
                {description}
              </Text>
            )}
            {evidence?.trim() && (
              <p className={styles.evidence}><strong>Engineering evidence</strong><span>{evidence}</span></p>
            )}
            <Flex gap="24" wrap>
              {content?.trim() && (
                <SmartLink
                  suffixIcon="arrowRight"
                  style={{ margin: "0", width: "fit-content" }}
                  href={href}
                  aria-label={`Read case study: ${title}`}
                >
                  <Text variant="body-default-s">Read case study</Text>
                </SmartLink>
              )}
              {link && (
                <SmartLink
                  suffixIcon="arrowUpRightFromSquare"
                  style={{ margin: "0", width: "fit-content" }}
                  href={link}
                >
                  <Text variant="body-default-s">View project</Text>
                </SmartLink>
              )}
            </Flex>
          </Column>
        )}
      </Flex>
    </Column>
  );
};
