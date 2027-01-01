import { Paper, SimpleGrid, Stack, Text, Title } from "@mantine/core";
import { profile } from "../data/site";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

const stats = [
  { value: String(profile.publicRepos), label: "public repositories" },
  { value: String(profile.codingSince), label: "coding since" },
  { value: "4+", label: "languages in my toolbox" },
  { value: "CAP", label: "exam I'm building tools for" },
];

export function About() {
  return (
    <Section id="about" eyebrow="01 · About" title="A little about me">
      <SimpleGrid cols={{ base: 1, md: 2 }} spacing={{ base: "lg", md: 64 }}>
        <Reveal>
          <Stack gap="md">
            <Text fz="md" lh={1.7}>
              Hey! I&apos;m {profile.name} — a {profile.age}-year-old
              developer from Taiwan. I've already shared {profile.publicRepos}{" "}
              public repositories , I will keep on building things that I like.
            </Text>
            <Text fz="md" lh={1.7}>
              Lately I've been building <Text span fw={600} c="brand">CAPReview</Text>, a review app for Taiwan's CAP exam(I'm also taking it soon)
            </Text>
          </Stack>
        </Reveal>

        <Reveal delay={120}>
          <SimpleGrid cols={2} spacing="sm">
            {stats.map((stat) => (
              <Paper
                key={stat.label}
                p="md"
                radius="md"
                withBorder
                style={{ borderColor: "rgba(255, 255, 255, 0.07)" }}
              >
                <Text fz={26} fw={800} c="brand" lh={1.1}>
                  {stat.value}
                </Text>
                <Text c="dimmed" fz="sm" mt={4}>
                  {stat.label}
                </Text>
              </Paper>
            ))}
          </SimpleGrid>
        </Reveal>
      </SimpleGrid>
    </Section>
  );
}
