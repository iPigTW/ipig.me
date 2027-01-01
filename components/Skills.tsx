import { Group, Paper, SimpleGrid, Stack, Text, Title } from "@mantine/core";
import { skillGroups } from "../data/site";
import { Reveal } from "./Reveal";
import { Section } from "./Section";
import classes from "../styles/effects.module.css";

export function Skills() {
  return (
    <Section id="skills" eyebrow="02 · Skills" title="Things I work with">
      <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="md">
        {skillGroups.map((group, i) => (
          <Reveal key={group.title} delay={i * 100}>
            <Paper
              p="lg"
              radius="md"
              withBorder
              h="100%"
              className={classes.cardHover}
              style={{ borderColor: "rgba(255, 255, 255, 0.07)" }}
            >
              <Title order={4} fz="md" mb="md">
                {group.title}
              </Title>
              <Stack gap="xs" align="flex-start">
                {group.skills.map((skill) => (
                  <Group key={skill.label} gap={8} className={classes.chip}>
                    <skill.icon size={15} style={{ color: skill.color }} />
                    <Text fz="sm">{skill.label}</Text>
                  </Group>
                ))}
              </Stack>
            </Paper>
          </Reveal>
        ))}
      </SimpleGrid>
    </Section>
  );
}
