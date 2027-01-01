import { Anchor, Box, Divider, Group, Text } from "@mantine/core";
import { socials } from "../data/site";

export function Footer() {
  return (
    <Box component="footer" mt="xl">
      <Divider style={{ borderColor: "rgba(255, 255, 255, 0.06)" }} />
      <Group justify="space-between" py="md" px="md" maw={1200} mx="auto">
        <Text c="dimmed" fz="sm">
          © {new Date().getFullYear()} iPig · Built with Next.js &amp; Mantine
        </Text>
        <Group gap="sm">
          {socials.map((social) => (
            <Anchor
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              c="dimmed"
              underline="never"
              aria-label={social.label}
            >
              <social.icon size={16} />
            </Anchor>
          ))}
        </Group>
      </Group>
    </Box>
  );
}
