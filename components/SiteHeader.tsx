import { Anchor, Box, Container, Group, Text, UnstyledButton } from "@mantine/core";
import { FaGithub } from "react-icons/fa";
import { navLinks, profile } from "../data/site";
import classes from "../styles/effects.module.css";

/** Sticky, blurred navigation bar with anchor links. */
export function SiteHeader() {
  return (
    <Box
      component="header"
      style={{
        position: "sticky",
        top: 0,
        zIndex: 100,
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        background: "rgba(10, 12, 17, 0.78)",
        borderBottom: "1px solid rgba(255, 255, 255, 0.06)",
      }}
    >
      <Container size="md" px="md">
        <Group justify="space-between" h={64}>
          <Anchor
            href="#top"
            inherit
            underline="never"
            className={classes.navLink}
          >
            <Group gap={8}>
              <img
                src={profile.avatar}
                alt=""
                width={28}
                height={28}
                style={{ borderRadius: "50%" }}
              />
              <Text fw={700} fz="lg">
                {profile.name}
                <Text span c="brand" ml={2}>
                  .me
                </Text>
              </Text>
            </Group>
          </Anchor>

          <Group gap="lg" visibleFrom="sm">
            {navLinks.map((link) => (
              <UnstyledButton key={link.href} component="a" href={link.href}>
                <Text fz="sm" c="dimmed" className={classes.navLink}>
                  {link.label}
                </Text>
              </UnstyledButton>
            ))}
          </Group>

          <Anchor
            href="https://github.com/iPigTW"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            c="dimmed"
            underline="never"
            style={{ lineHeight: 0 }}
          >
            <FaGithub size={20} className={classes.navLink} />
          </Anchor>
        </Group>
      </Container>
    </Box>
  );
}
