import {
  Anchor,
  Badge,
  Box,
  Button,
  Card,
  Group,
  SimpleGrid,
  Stack,
  Text,
} from "@mantine/core";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import { profile, projects } from "../data/site";
import { Reveal } from "./Reveal";
import { Section } from "./Section";
import classes from "../styles/effects.module.css";

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="03 · Projects"
      title="Some things I've built"
    >
      <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="md">
        {projects.map((project, i) => (
          <Reveal key={project.name} delay={i * 100}>
            <Card
              padding="lg"
              radius="md"
              withBorder
              h="100%"
              className={classes.cardHover}
              style={{ borderColor: "rgba(255, 255, 255, 0.07)" }}
            >
              <Group justify="space-between" align="flex-start" mb="sm">
                <Box
                  style={{
                    display: "grid",
                    placeItems: "center",
                    width: 44,
                    height: 44,
                    borderRadius: "var(--mantine-radius-md)",
                    background: "rgba(255, 255, 255, 0.05)",
                  }}
                >
                  <project.icon size={20} style={{ color: project.color }} />
                </Box>

                <Group gap="xs" c="dimmed">
                  {project.live && (
                    <Anchor
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      c="dimmed"
                      underline="never"
                      aria-label={`${project.name} live site`}
                    >
                      <FaExternalLinkAlt size={14} />
                    </Anchor>
                  )}
                  <Anchor
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    c="dimmed"
                    underline="never"
                    aria-label={`${project.name} on GitHub`}
                  >
                    <FaGithub size={16} />
                  </Anchor>
                </Group>
              </Group>

              <Text fw={600} fz="lg" component="a" href={project.href} target="_blank" rel="noreferrer" c="var(--mantine-color-text)">
                {project.name}
              </Text>

              <Text c="dimmed" fz="sm" mt={6} lh={1.55}>
                {project.description}
              </Text>

              <Group gap={6} mt="md">
                {project.tech.map((tech) => (
                  <Badge key={tech} variant="light" color="brand" size="sm">
                    {tech}
                  </Badge>
                ))}
              </Group>
            </Card>
          </Reveal>
        ))}
      </SimpleGrid>

      <Reveal>
        <Group justify="center" mt={28}>
          <Button
            variant="subtle"
            component="a"
            href="https://github.com/iPigTW?tab=repositories"
            target="_blank"
            rel="noreferrer"
            rightSection={<FaGithub />}
          >
            All {profile.publicRepos} repositories on GitHub
          </Button>
        </Group>
      </Reveal>
    </Section>
  );
}
