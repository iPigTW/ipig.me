import { Paper, SimpleGrid, Stack, Text } from "@mantine/core";
import { socials } from "../data/site";
import { Reveal } from "./Reveal";
import { Section } from "./Section";
import classes from "../styles/effects.module.css";

export function Contact() {
  return (
    <Section id="contact" eyebrow="04 · Contact" title="Get in touch">
      <Text c="dimmed" fz="md" maw={520}>
        Want to chat about a project, or just say hi? My Discord is always
        open — or find me anywhere below.
      </Text>

      <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="md" mt="xl">
        {socials.map((social, i) => (
          <Reveal key={social.label} delay={i * 100}>
            <Paper
              component="a"
              href={social.href}
              target="_blank"
              rel="noreferrer"
              p="lg"
              radius="md"
              withBorder
              h="100%"
              className={classes.cardHover}
              style={{
                borderColor: "rgba(255, 255, 255, 0.07)",
                display: "block",
                color: "inherit",
                textDecoration: "none",
              }}
            >
              <Stack gap={4}>
                <social.icon size={26} style={{ color: social.color }} />
                <Text fw={600} fz="lg" mt={10}>
                  {social.label}
                </Text>
                <Text c="dimmed" fz="sm">
                  {social.handle}
                </Text>
                <Text fz="sm" mt={4}>
                  {social.note}
                </Text>
              </Stack>
            </Paper>
          </Reveal>
        ))}
      </SimpleGrid>
    </Section>
  );
}
